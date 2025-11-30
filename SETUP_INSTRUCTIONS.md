# 🚀 Setup Instructions for AI-Powered Resume & Job Matcher

## Prerequisites

- Node.js 18+ installed
- MongoDB Atlas account (free tier works)
- AWS account with S3 bucket created
- OpenAI API key

## Backend Setup

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Create `.env` file in `backend/` directory

```env
# Server
PORT=4000
NODE_ENV=development
CLIENT_URL=http://localhost:5173

# Database
MONGO_URI=your_mongodb_atlas_connection_string

# JWT
JWT_SECRET=your_super_secret_jwt_key_here_min_32_chars

# AWS S3
AWS_ACCESS_KEY_ID=your_aws_access_key
AWS_SECRET_ACCESS_KEY=your_aws_secret_key
AWS_REGION=us-east-1
S3_BUCKET=your_bucket_name

# OpenAI
OPENAI_API_KEY=your_openai_api_key

# Redis (Optional - for background jobs)
REDIS_URL=redis://localhost:6379
```

### 3. Install Missing AWS SDK Package

```bash
npm install @aws-sdk/client-s3 @aws-sdk/s3-request-presigner
```

### 4. Start Backend

```bash
npm run dev
```

Backend will run on `http://localhost:4000`

## Frontend Setup

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Create `.env` file in `frontend/` directory

```env
VITE_API_URL=http://localhost:4000/api
```

### 3. Start Frontend

```bash
npm run dev
```

Frontend will run on `http://localhost:5173`

## MongoDB Atlas Vector Search Setup (Optional but Recommended)

1. Go to MongoDB Atlas Dashboard
2. Navigate to your cluster → Search → Create Search Index
3. Create a Vector Search index on `job_posts` collection:

```json
{
  "mappings": {
    "dynamic": false,
    "fields": {
      "embedding": {
        "dimensions": 3072,
        "similarity": "cosine",
        "type": "knnVector"
      }
    }
  }
}
```

## AWS S3 Setup

1. Create an S3 bucket
2. Configure CORS:

```json
[
  {
    "AllowedHeaders": ["*"],
    "AllowedMethods": ["GET", "PUT", "POST", "DELETE"],
    "AllowedOrigins": ["http://localhost:5173"],
    "ExposeHeaders": []
  }
]
```

3. Create IAM user with S3 permissions:
   - `s3:PutObject`
   - `s3:GetObject`
   - `s3:DeleteObject`

## Testing the Application

1. Start backend: `cd backend && npm run dev`
2. Start frontend: `cd frontend && npm run dev`
3. Open browser: `http://localhost:5173`
4. Register a new account
5. Upload a resume (PDF or DOCX)
6. Paste a job description to get similarity score
7. View matched jobs

## Common Issues

### Backend won't start
- Check MongoDB connection string
- Ensure all environment variables are set
- Check if port 4000 is available

### File upload fails
- Verify AWS credentials
- Check S3 bucket name and region
- Ensure CORS is configured on S3 bucket

### OpenAI API errors
- Verify API key is correct
- Check API quota/credits
- Ensure you have access to `text-embedding-3-large` model

### Frontend can't connect to backend
- Check `VITE_API_URL` in frontend `.env`
- Ensure backend is running
- Check CORS settings in backend

## Next Steps

1. Set up background worker for job fetching (optional)
2. Configure MongoDB Vector Search for better job matching
3. Add more job sources (LinkedIn, Indeed, etc.)
4. Deploy to production (Vercel for frontend, Render/Heroku for backend)



