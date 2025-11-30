/**
 * Calculate cosine similarity between two vectors
 * @param {number[]} vecA - First vector
 * @param {number[]} vecB - Second vector
 * @returns {number} Cosine similarity score (-1 to 1)
 */
function cosineSimilarity(vecA, vecB) {
  if (vecA.length !== vecB.length) {
    throw new Error('Vectors must have the same length');
  }

  let dotProduct = 0;
  let normA = 0;
  let normB = 0;

  for (let i = 0; i < vecA.length; i++) {
    dotProduct += vecA[i] * vecB[i];
    normA += vecA[i] * vecA[i];
    normB += vecB[i] * vecB[i];
  }

  const denominator = Math.sqrt(normA) * Math.sqrt(normB);
  
  if (denominator === 0) {
    return 0;
  }

  return dotProduct / denominator;
}

/**
 * Convert similarity score (-1 to 1) to percentage (0 to 100)
 * @param {number} similarity - Cosine similarity score
 * @returns {number} Percentage (0-100)
 */
function toPercent(similarity) {
  if (similarity === null || similarity === undefined) {
    return 0;
  }
  // Normalize from [-1, 1] to [0, 1], then to [0, 100]
  return Math.round(((similarity + 1) / 2) * 100);
}

/**
 * Calculate similarity for individual sections
 * @param {Object} resumeSections - Resume sections with embeddings
 * @param {number[]} jdEmbedding - Job description embedding
 * @returns {Object} Similarity scores per section
 */
function sectionSimilarity(resumeSections, jdEmbedding) {
  const scores = {};
  
  if (resumeSections.skillsEmbedding && jdEmbedding) {
    scores.skills = toPercent(cosineSimilarity(resumeSections.skillsEmbedding, jdEmbedding));
  }
  
  if (resumeSections.experienceEmbedding && jdEmbedding) {
    scores.experience = toPercent(cosineSimilarity(resumeSections.experienceEmbedding, jdEmbedding));
  }
  
  return scores;
}

module.exports = {
  cosineSimilarity,
  toPercent,
  sectionSimilarity
};



