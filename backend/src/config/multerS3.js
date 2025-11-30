const multer = require('multer');
const multerS3 = require('multer-s3');
const { S3Client } = require('@aws-sdk/client-s3');
const path = require('path');

// Lazy initialization function
function getUpload() {
  // Validate required environment variables
  if (!process.env.S3_BUCKET) {
    throw new Error('S3_BUCKET environment variable is required. Please check your .env file.');
  }
  if (!process.env.AWS_ACCESS_KEY_ID || !process.env.AWS_SECRET_ACCESS_KEY) {
    throw new Error('AWS_ACCESS_KEY_ID and AWS_SECRET_ACCESS_KEY are required. Please check your .env file.');
  }

  // Initialize S3 client
  const s3Client = new S3Client({
    region: process.env.AWS_REGION || 'us-east-1',
    credentials: {
      accessKeyId: process.env.AWS_ACCESS_KEY_ID,
      secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
    }
  });

  // Configure multer for S3 upload
  return multer({
    storage: multerS3({
      s3: s3Client,
      bucket: process.env.S3_BUCKET,
      acl: 'private', // or 'public-read' if you want public access
      key: function (req, file, cb) {
        // Generate unique filename: userId_timestamp_originalname
        const userId = req.user?._id || req.user?.id || 'anonymous';
        const timestamp = Date.now();
        const ext = path.extname(file.originalname);
        const filename = `${userId}/${timestamp}${ext}`;
        cb(null, filename);
      },
      contentType: multerS3.AUTO_CONTENT_TYPE
    }),
    limits: {
      fileSize: 10 * 1024 * 1024 // 10MB limit
    },
    fileFilter: (req, file, cb) => {
      // Accept only PDF and DOCX files
      const allowedTypes = ['.pdf', '.docx'];
      const ext = path.extname(file.originalname).toLowerCase();
      
      if (allowedTypes.includes(ext)) {
        cb(null, true);
      } else {
        cb(new Error('Only PDF and DOCX files are allowed'), false);
      }
    }
  });
}

// Export a function that returns the upload middleware
module.exports = (req, res, next) => {
  try {
    const upload = getUpload();
    return upload.single('resume')(req, res, next);
  } catch (error) {
    return res.status(500).json({ 
      error: 'File upload configuration error',
      message: error.message 
    });
  }
};

