const router = require('express').Router();
const auth = require('../middleware/auth');
const JobPost = require('../models/JobPost');
const Resume = require('../models/Resume');
const { cosineSimilarity, toPercent } = require('../utils/similarity');

/**
 * Get all jobs with filters
 * GET /api/jobs?location=remote&minSalary=50000&source=linkedin
 */
router.get('/', async (req, res, next) => {
  try {
    const { location, remote, source, minSalary, search, page = 1, limit = 20 } = req.query;
    
    const query = {};
    
    if (location) {
      query.location = new RegExp(location, 'i');
    }
    
    if (remote === 'true') {
      query.remote = true;
    }
    
    if (source) {
      query.source = source;
    }
    
    if (minSalary) {
      query['salaryRange.min'] = { $gte: parseInt(minSalary) };
    }
    
    if (search) {
      query.$or = [
        { title: new RegExp(search, 'i') },
        { company: new RegExp(search, 'i') },
        { jdText: new RegExp(search, 'i') }
      ];
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    
    const jobs = await JobPost.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit))
      .select('-embedding -jdText'); // Exclude heavy fields for list view

    const total = await JobPost.countDocuments(query);

    res.json({
      jobs,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (error) {
    next(error);
  }
});

/**
 * Get job by ID
 * GET /api/jobs/:id
 */
router.get('/:id', async (req, res, next) => {
  try {
    const job = await JobPost.findById(req.params.id).select('-embedding');
    
    if (!job) {
      return res.status(404).json({ error: 'Job not found' });
    }

    res.json(job);
  } catch (error) {
    next(error);
  }
});

/**
 * Get matched jobs for a resume
 * GET /api/jobs/resume/:resumeId?minScore=70&location=remote
 */
router.get('/resume/:resumeId', auth, async (req, res, next) => {
  try {
    const { resumeId } = req.params;
    const { minScore = 60, location, remote, limit = 20 } = req.query;

    // Get resume
    const resume = await Resume.findOne({
      _id: resumeId,
      userId: req.user.id
    });

    if (!resume) {
      return res.status(404).json({ error: 'Resume not found' });
    }

    if (!resume.embedding || resume.embedding.length === 0) {
      return res.status(400).json({ error: 'Resume embedding not found. Please upload and analyze resume first.' });
    }

    // Build query for filters
    const query = {};
    if (location) {
      query.location = new RegExp(location, 'i');
    }
    if (remote === 'true') {
      query.remote = true;
    }

    // Get all jobs matching filters (we'll calculate similarity in memory for now)
    // For production, use MongoDB Vector Search or Pinecone
    const jobs = await JobPost.find(query)
      .limit(parseInt(limit) * 2) // Get more to filter by score
      .select('title company location remote source sourceUrl salaryRange skills experienceRequired postedDate embedding');

    // Calculate similarity for each job
    const jobsWithScores = jobs
      .map(job => {
        if (!job.embedding || job.embedding.length === 0) return null;
        
        const similarity = cosineSimilarity(resume.embedding, job.embedding);
        const score = toPercent(similarity);
        
        return {
          ...job.toObject(),
          similarity: score,
          embedding: undefined // Remove embedding from response
        };
      })
      .filter(job => job && job.similarity >= parseInt(minScore))
      .sort((a, b) => b.similarity - a.similarity)
      .slice(0, parseInt(limit));

    res.json({
      jobs: jobsWithScores,
      resumeId: resume._id
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;



