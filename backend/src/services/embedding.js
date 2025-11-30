const OpenAI = require('openai');
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

async function embedText(text) {
  const { data } = await openai.embeddings.create({
    model: 'text-embedding-3-large',
    input: text.slice(0, 8000)
  });
  return data[0].embedding;
}

async function embedSections(sections) {
  const merged = [
    sections.summary,
    sections.skills.join(', '),
    sections.experience.map(e => e.bullets.join(' ')).join(' ')
  ].filter(Boolean).join('\n');
  return embedText(merged);
}

module.exports = { embedText, embedSections };