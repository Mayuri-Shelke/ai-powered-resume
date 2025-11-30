# AI-Powered Resume & Job Matcher

A full-stack MERN application that uses AI to analyze resumes, match them with job descriptions, and suggest improvements for better ATS compatibility.

## 🚀 Features

- **Resume Upload & Parsing**: Upload PDF/DOCX resumes and automatically extract sections (Skills, Experience, Education)
- **AI-Powered Analysis**: 
  - Calculate similarity score between resume and job description
  - Extract missing ATS keywords
  - Generate AI-suggested resume improvements
- **Job Matching**: Find matching jobs using vector similarity search
- **User Authentication**: Secure JWT-based authentication
- **Beautiful UI**: Modern, responsive design with Tailwind CSS

## 🛠️ Tech Stack

### Frontend
- React (Vite)
- Tailwind CSS
- React Query (TanStack Query)
- Zustand (State Management)
- React Router
- Axios

### Backend
- Node.js + Express
- MongoDB Atlas
- AWS S3 (File Storage)
- OpenAI API (Embeddings + GPT)
- JWT Authentication

## 📁 Project Structure

```
ai-powered-resume/
├── backend/
│   └── src/
│       ├── config/          # MongoDB, S3 configuration
│       ├── middleware/      # Auth, error handling
│       ├── models/          # Mongoose models (User, Resume, JobPost)
│       ├── routes/          # API routes (auth, resume, jobs)
│       ├── services/        # Business logic (parsing, embedding, ATS)
│       └── utils/           # Helper functions (similarity, skills)
│
└── frontend/
    └── src/
        ├── api/             # API client configuration
        ├── components/     # React components
        │   ├── Auth/       # Login, Register forms
        │   ├── Resume/     # Similarity gauge, keyword list, rewrite table
        │   └── Jobs/       # Job card, filters
        ├── hooks/          # Custom React hooks
        ├── pages/          # Page components
        ├── store/          # Zustand store
        └── App.jsx         # Main app with routing
```

## 🚦 Getting Started

### Prerequisites

- Node.js 18+
- MongoDB Atlas account
- AWS account with S3 bucket
- OpenAI API key

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd ai-powered-resume
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   ```
   
   Create `.env` file:
   ```env
   PORT=4000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_secret_key
   AWS_ACCESS_KEY_ID=your_aws_key
   AWS_SECRET_ACCESS_KEY=your_aws_secret
   AWS_REGION=us-east-1
   S3_BUCKET=your_bucket_name
   OPENAI_API_KEY=your_openai_key
   CLIENT_URL=http://localhost:5173
   ```

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   ```
   
   Create `.env` file:
   ```env
   VITE_API_URL=http://localhost:4000/api
   ```

4. **Run the application**
   ```bash
   # Terminal 1 - Backend
   cd backend
   npm run dev
   
   # Terminal 2 - Frontend
   cd frontend
   npm run dev
   ```

5. **Open browser**
   Navigate to `http://localhost:5173`

## 📖 How It Works

### Data Flow

1. **User Uploads Resume**
   - File uploaded to AWS S3
   - Text extracted from PDF/DOCX
   - Sections parsed (Skills, Experience, Education)

2. **AI Processing**
   - Resume text converted to embeddings (OpenAI)
   - If JD provided: JD also embedded
   - Cosine similarity calculated between vectors

3. **ATS Analysis**
   - Skills extracted from both resume and JD
   - Missing keywords identified
   - GPT generates improved bullet points with keywords

4. **Job Matching**
   - Resume embedding compared with job embeddings
   - Vector similarity search returns top matches
   - Results filtered and sorted by score

### Key Modules

- **Embedding Service**: Converts text to vectors using OpenAI
- **Similarity Calculator**: Computes cosine similarity between vectors
- **Resume Parser**: Extracts structured data from PDF/DOCX
- **ATS Service**: Identifies missing keywords and suggests improvements
- **Job Matcher**: Vector search for finding relevant jobs

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- File type validation
- CORS protection
- Helmet.js security headers
- Input validation

## 📝 API Endpoints

### Auth
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Resumes
- `POST /api/resumes` - Upload and analyze resume
- `GET /api/resumes` - Get all user resumes
- `GET /api/resumes/:id` - Get single resume
- `DELETE /api/resumes/:id` - Delete resume

### Jobs
- `GET /api/jobs` - List all jobs (with filters)
- `GET /api/jobs/:id` - Get single job
- `GET /api/jobs/resume/:resumeId` - Get matched jobs for resume

## 🚀 Deployment

### Backend (Render/Heroku)
1. Connect GitHub repository
2. Set environment variables
3. Deploy

### Frontend (Vercel/Netlify)
1. Connect repository
2. Set `VITE_API_URL` to production backend URL
3. Deploy

### MongoDB Atlas
- Create cluster
- Set up Vector Search index (optional but recommended)
- Whitelist deployment IPs

## 📚 Learn More

This project demonstrates:
- Full-stack MERN development
- AI/ML integration (embeddings, LLMs)
- Vector similarity search
- File processing (PDF/DOCX)
- Cloud storage (AWS S3)
- Authentication & authorization
- Modern React patterns (hooks, state management)

## 🤝 Contributing

Contributions welcome! Please open an issue or submit a PR.

## 📄 License

MIT



