const { S3Client, GetObjectCommand } = require('@aws-sdk/client-s3');
const pdf = require('pdf-parse');
const mammoth = require('mammoth');

// Initialize S3 client
const s3Client = new S3Client({
  region: process.env.AWS_REGION || 'us-east-1',
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
  }
});

/**
 * Download file from S3 and return buffer
 */
async function downloadFromS3(s3Key) {
  try {
    const command = new GetObjectCommand({
      Bucket: process.env.S3_BUCKET,
      Key: s3Key
    });
    
    const response = await s3Client.send(command);
    const chunks = [];
    
    for await (const chunk of response.Body) {
      chunks.push(chunk);
    }
    
    return Buffer.concat(chunks);
  } catch (error) {
    console.error('Error downloading from S3:', error);
    throw new Error('Failed to download file from S3');
  }
}

/**
 * Parse PDF file
 */
async function parsePDF(buffer) {
  try {
    const data = await pdf(buffer);
    return data.text;
  } catch (error) {
    console.error('Error parsing PDF:', error);
    throw new Error('Failed to parse PDF file');
  }
}

/**
 * Parse DOCX file
 */
async function parseDOCX(buffer) {
  try {
    const result = await mammoth.extractRawText({ buffer });
    return result.value;
  } catch (error) {
    console.error('Error parsing DOCX:', error);
    throw new Error('Failed to parse DOCX file');
  }
}

/**
 * Extract sections from resume text
 */
function sectionize(text) {
  const sections = {
    summary: '',
    skills: [],
    experience: [],
    education: []
  };

  if (!text) return sections;

  const lines = text.split('\n').map(line => line.trim()).filter(line => line.length > 0);
  
  let currentSection = null;
  let currentExperience = null;
  let currentEducation = null;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].toLowerCase();
    
    // Detect section headers
    if (line.match(/^(summary|objective|profile|about)/)) {
      currentSection = 'summary';
      continue;
    }
    
    if (line.match(/^(skills?|technical skills?|competencies)/)) {
      currentSection = 'skills';
      continue;
    }
    
    if (line.match(/^(experience|work experience|employment|professional experience)/)) {
      currentSection = 'experience';
      continue;
    }
    
    if (line.match(/^(education|academic|qualifications)/)) {
      currentSection = 'education';
      continue;
    }

    // Process content based on current section
    if (currentSection === 'summary' && !sections.summary) {
      sections.summary = lines[i];
    }
    
    if (currentSection === 'skills') {
      // Extract skills (comma-separated or bullet points)
      const skillLine = lines[i].replace(/^[•\-\*]\s*/, '');
      const skills = skillLine.split(/[,;|]/).map(s => s.trim()).filter(s => s.length > 0);
      sections.skills.push(...skills);
    }
    
    if (currentSection === 'experience') {
      // Try to detect job entries (usually have company name or dates)
      if (lines[i].match(/\d{4}|\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)\b/i)) {
        // New experience entry
        if (currentExperience) {
          sections.experience.push(currentExperience);
        }
        currentExperience = {
          role: lines[i],
          company: lines[i + 1] || '',
          duration: '',
          bullets: []
        };
        i++; // Skip next line (likely company)
        continue;
      }
      
      // Bullet points (usually start with •, -, *, or numbers)
      if (lines[i].match(/^[•\-\*\d]/)) {
        if (currentExperience) {
          currentExperience.bullets.push(lines[i].replace(/^[•\-\*\d.]\s*/, ''));
        }
      }
    }
    
    if (currentSection === 'education') {
      // Education entries (usually have degree, school, year)
      if (lines[i].match(/\b(bachelor|master|phd|b\.?s\.?|m\.?s\.?|b\.?a\.?|m\.?a\.?)/i)) {
        if (currentEducation) {
          sections.education.push(currentEducation);
        }
        const parts = lines[i].split(',').map(p => p.trim());
        currentEducation = {
          degree: parts[0] || '',
          field: parts[1] || '',
          school: lines[i + 1] || '',
          year: lines[i].match(/\d{4}/)?.[0] || ''
        };
        i++;
        continue;
      }
    }
  }

  // Push last experience/education if exists
  if (currentExperience) {
    sections.experience.push(currentExperience);
  }
  if (currentEducation) {
    sections.education.push(currentEducation);
  }

  // Clean up skills (remove duplicates, empty strings)
  sections.skills = [...new Set(sections.skills.filter(s => s.length > 0))];

  return {
    fullText: text,
    sections
  };
}

/**
 * Main function to parse resume from S3
 */
async function parseFromS3(s3Key) {
  try {
    // Download file from S3
    const buffer = await downloadFromS3(s3Key);
    
    // Determine file type and parse
    let text = '';
    if (s3Key.endsWith('.pdf')) {
      text = await parsePDF(buffer);
    } else if (s3Key.endsWith('.docx')) {
      text = await parseDOCX(buffer);
    } else {
      throw new Error('Unsupported file type. Only PDF and DOCX are supported.');
    }
    
    // Extract sections
    const parsed = sectionize(text);
    
    return parsed;
  } catch (error) {
    console.error('Error parsing resume:', error);
    throw error;
  }
}

module.exports = {
  parseFromS3,
  sectionize,
  parsePDF,
  parseDOCX
};



