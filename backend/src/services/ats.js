const OpenAI = require('openai');
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
const { extractSkills } = require('../utils/skills');

async function generate(parsed, jdText) {
  const resumeSkills = new Set(parsed.sections.skills.map(s => s.toLowerCase()));
  const jdSkills = extractSkills(jdText);
  const missing = jdSkills.filter(skill => !resumeSkills.has(skill));
  const rewrites = await Promise.all(
    parsed.sections.experience.flatMap(exp =>
      exp.bullets.map(bullet => rewriteBullet(bullet, missing.slice(0, 5)))
    )
  );
  return { missing, rewrites };
}

async function rewriteBullet(bullet, keywords) {
  if (!keywords.length) return bullet;
  const prompt = `Rewrite this resume bullet point to naturally include these keywords: ${keywords.join(', ')}. Keep all facts accurate and maintain a professional tone. Original: "${bullet}"`;
  
  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.3,
      max_tokens: 150
    });
    
    return completion.choices[0].message.content.trim();
  } catch (error) {
    console.error('Error rewriting bullet:', error);
    return bullet; // Return original if AI fails
  }
}

module.exports = { generate };