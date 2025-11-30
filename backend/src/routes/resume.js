const router = require('express').Router();
const uploadMiddleware = require('../config/multerS3');
const auth = require('../middleware/auth');
const resumeService = require('../services/resumeService');
const Resume = require('../models/Resume');

// Upload and analyze resume
router.post('/', auth, uploadMiddleware, async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const jdText = req.body.jobDescription || '';
    const result = await resumeService.handleUpload({
      userId: req.user._id,
      s3Key: req.file.key,
      jdText
    });
    res.json(result);
  } catch (err) {
    next(err);
  }
});

// Get all resumes for current user
router.get('/', auth, async (req, res, next) => {
  try {
    const resumes = await Resume.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .select('-embedding'); // Don't send embeddings to frontend
    
    res.json(resumes);
  } catch (err) {
    next(err);
  }
});

// Get single resume by ID
router.get('/:id', auth, async (req, res, next) => {
  try {
    const resume = await Resume.findOne({
      _id: req.params.id,
      userId: req.user._id
    }).select('-embedding');
    
    if (!resume) {
      return res.status(404).json({ error: 'Resume not found' });
    }
    
    res.json(resume);
  } catch (err) {
    next(err);
  }
});

// Delete resume
router.delete('/:id', auth, async (req, res, next) => {
  try {
    const resume = await Resume.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id
    });
    
    if (!resume) {
      return res.status(404).json({ error: 'Resume not found' });
    }
    
    res.json({ message: 'Resume deleted successfully' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;