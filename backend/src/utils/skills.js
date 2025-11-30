/**
 * Extract skills from text using keyword matching
 * Common tech skills and keywords
 */
const COMMON_SKILLS = [
  // Programming Languages
  'javascript', 'typescript', 'python', 'java', 'c++', 'c#', 'go', 'rust', 'php', 'ruby', 'swift', 'kotlin',
  // Web Technologies
  'react', 'vue', 'angular', 'node.js', 'express', 'next.js', 'html', 'css', 'sass', 'tailwind', 'bootstrap',
  // Databases
  'mongodb', 'postgresql', 'mysql', 'redis', 'elasticsearch', 'dynamodb', 'sql', 'nosql',
  // Cloud & DevOps
  'aws', 'azure', 'gcp', 'docker', 'kubernetes', 'ci/cd', 'jenkins', 'git', 'github', 'gitlab',
  // Frameworks & Tools
  'django', 'flask', 'spring', 'laravel', 'rails', 'graphql', 'rest api', 'microservices',
  // Data & AI
  'machine learning', 'deep learning', 'tensorflow', 'pytorch', 'nlp', 'data science', 'pandas', 'numpy',
  // Mobile
  'react native', 'flutter', 'ios', 'android',
  // Other
  'agile', 'scrum', 'jira', 'confluence', 'figma', 'adobe xd'
];

/**
 * Extract skills from job description or resume text
 * @param {string} text - Text to extract skills from
 * @returns {string[]} Array of found skills (lowercase)
 */
function extractSkills(text) {
  if (!text || typeof text !== 'string') {
    return [];
  }

  const textLower = text.toLowerCase();
  const foundSkills = new Set();

  // Check for each skill in the text
  COMMON_SKILLS.forEach(skill => {
    // Use word boundary regex for better matching
    const regex = new RegExp(`\\b${skill.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
    if (regex.test(textLower)) {
      foundSkills.add(skill.toLowerCase());
    }
  });

  // Also extract skills mentioned in common patterns
  // Pattern: "Skills: JavaScript, React, Node.js"
  const skillsPattern = /(?:skills?|technologies?|tools?|proficient in|experience with)[:\-]?\s*([^.\n]+)/gi;
  const matches = text.matchAll(skillsPattern);
  
  for (const match of matches) {
    const skillsList = match[1].split(/[,;|•]/).map(s => s.trim().toLowerCase());
    skillsList.forEach(skill => {
      if (skill.length > 2 && skill.length < 30) {
        foundSkills.add(skill);
      }
    });
  }

  return Array.from(foundSkills);
}

/**
 * Normalize skill name (remove variations)
 * @param {string} skill - Skill name
 * @returns {string} Normalized skill name
 */
function normalizeSkill(skill) {
  const normalized = skill.toLowerCase().trim();
  
  // Handle common variations
  const variations = {
    'js': 'javascript',
    'ts': 'typescript',
    'node': 'node.js',
    'reactjs': 'react',
    'vuejs': 'vue',
    'angularjs': 'angular'
  };

  return variations[normalized] || normalized;
}

module.exports = {
  extractSkills,
  normalizeSkill,
  COMMON_SKILLS
};



