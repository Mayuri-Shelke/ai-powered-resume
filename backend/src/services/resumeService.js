const Resume = require('../models/Resume');
const { parseFromS3 } = require('./parseResume');
const { embedSections, embedText } = require('./embedding');
const { cosineSimilarity, toPercent } = require('../utils/similarity');
const atsService = require('./ats');

async function handleUpload({ userId, s3Key, jdText }) {
  const parsed = await parseFromS3(s3Key);
  const resumeEmbedding = await embedSections(parsed.sections);
  let similarity = null;

  if (jdText) {
    const jdEmbedding = await embedText(jdText);
    similarity = cosineSimilarity(resumeEmbedding, jdEmbedding);
  }

  const ats = await atsService.generate(parsed, jdText);
  const resumeDoc = await Resume.create({
    userId,
    s3Key,
    sections: parsed.sections,
    embedding: resumeEmbedding,
    atsKeywords: ats.missing
  });

  return {
    resumeId: resumeDoc._id,
    similarity: similarity ? toPercent(similarity) : null,
    ats,
    parsed: parsed.sections,
    rewrites: ats.rewrites || []
  };
}

module.exports = { handleUpload };