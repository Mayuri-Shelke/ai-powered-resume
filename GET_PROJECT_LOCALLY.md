# 📥 How to Get This Project on Your Local Machine

You already have the project at `d:\ai_powered_resume\`! But here are different ways to get it:

---

## ✅ Option 1: You Already Have It! (Current Situation)

Your project is already at:
```
D:\ai_powered_resume\
```

**To use it:**
1. Open terminal in that folder
2. Install dependencies:
   ```bash
   # Backend
   cd backend
   npm install
   
   # Frontend (new terminal)
   cd frontend
   npm install
   ```
3. Create `.env` files (see ENV_SETUP_GUIDE.md)
4. Start the servers!

---

## 🔄 Option 2: Clone from Git Repository

If you want to put this on GitHub and clone it:

### Step 1: Create GitHub Repository
1. Go to [https://github.com/new](https://github.com/new)
2. Create a new repository (e.g., `ai-powered-resume`)
3. **Don't** initialize with README (you already have files)

### Step 2: Push Your Code to GitHub
```bash
cd d:\ai_powered_resume

# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: AI-Powered Resume Matcher"

# Add remote (replace YOUR_USERNAME and REPO_NAME)
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 3: Clone on Another Machine
```bash
git clone https://github.com/YOUR_USERNAME/REPO_NAME.git
cd REPO_NAME
```

---

## 📦 Option 3: Download as ZIP

### From Your Current Machine:
1. Right-click on `d:\ai_powered_resume\` folder
2. Select "Send to" → "Compressed (zipped) folder"
3. Share the ZIP file or copy to another machine

### Extract on Another Machine:
1. Extract the ZIP file
2. Open terminal in the extracted folder
3. Install dependencies:
   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```

---

## 🆕 Option 4: Create from Scratch (Step-by-Step)

If you want to recreate the project structure:

### Step 1: Create Project Folder
```bash
mkdir ai-powered-resume
cd ai-powered-resume
```

### Step 2: Initialize Backend
```bash
mkdir backend
cd backend
npm init -y
npm install express cors helmet morgan dotenv mongoose jsonwebtoken bcrypt multer multer-s3 @aws-sdk/client-s3 @aws-sdk/s3-request-presigner pdf-parse mammoth openai axios bull ioredis joi
npm install --save-dev nodemon
```

### Step 3: Initialize Frontend
```bash
cd ..
npm create vite@latest frontend -- --template react
cd frontend
npm install
npm install axios react-router-dom @tanstack/react-query zustand react-dropzone recharts
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### Step 4: Copy All Files
Copy all the files from your current `d:\ai_powered_resume\` folder to the new location.

---

## 🚀 Option 5: Quick Setup Script

Create a setup script to automate installation:

### Create `setup.bat` (Windows):
```batch
@echo off
echo Installing backend dependencies...
cd backend
call npm install
cd ..

echo Installing frontend dependencies...
cd frontend
call npm install
cd ..

echo Setup complete!
echo Don't forget to create .env files in backend/ and frontend/
pause
```

Run it:
```bash
setup.bat
```

---

## 📋 Complete Setup Checklist

Once you have the project folder:

### ✅ Backend Setup
- [ ] `cd backend`
- [ ] `npm install`
- [ ] Create `backend/.env` file
- [ ] Add MongoDB URI
- [ ] Add JWT_SECRET
- [ ] Add AWS credentials (optional for now)
- [ ] Add OpenAI key (optional for now)

### ✅ Frontend Setup
- [ ] `cd frontend`
- [ ] `npm install`
- [ ] Create `frontend/.env` file
- [ ] Add `VITE_API_URL=http://localhost:4000/api`

### ✅ Start Servers
- [ ] Terminal 1: `cd backend && npm run dev`
- [ ] Terminal 2: `cd frontend && npm run dev`
- [ ] Open browser: `http://localhost:5173`

---

## 🔧 Current Project Structure

Your project should have:
```
ai-powered-resume/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── utils/
│   ├── package.json
│   └── .env (you need to create this)
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── pages/
│   │   └── store/
│   ├── package.json
│   └── .env (you need to create this)
│
├── README.md
├── SETUP_INSTRUCTIONS.md
└── ENV_SETUP_GUIDE.md
```

---

## 💡 Quick Start (You Already Have Files!)

Since you already have the project:

1. **Install Dependencies:**
   ```bash
   # Backend
   cd d:\ai_powered_resume\backend
   npm install
   
   # Frontend (new terminal)
   cd d:\ai_powered_resume\frontend
   npm install
   ```

2. **Create Environment Files:**
   - Create `backend/.env` (see ENV_SETUP_GUIDE.md)
   - Create `frontend/.env` with:
     ```env
     VITE_API_URL=http://localhost:4000/api
     ```

3. **Start Development:**
   ```bash
   # Terminal 1 - Backend
   cd d:\ai_powered_resume\backend
   npm run dev
   
   # Terminal 2 - Frontend
   cd d:\ai_powered_resume\frontend
   npm run dev
   ```

---

## 🎯 What You Need Right Now

Since you already have the project folder:

1. ✅ **Project files** - You have them!
2. ⚠️ **Dependencies** - Run `npm install` in both folders
3. ⚠️ **Environment variables** - Create `.env` files
4. ⚠️ **MongoDB** - Set up Atlas or local MongoDB

---

## ❓ Common Questions

**Q: Do I need to download anything else?**  
A: Just Node.js (if not installed) and the dependencies via `npm install`

**Q: Can I move the folder?**  
A: Yes! Just move `d:\ai_powered_resume\` anywhere you want

**Q: Can I use it on another computer?**  
A: Yes! Copy the folder or clone from Git, then run `npm install` again

**Q: Do I need internet?**  
A: Yes, for `npm install` and if using MongoDB Atlas. For local MongoDB, you can work offline after setup.

---

## 🚀 Next Steps

1. **Install dependencies** (if not done):
   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```

2. **Set up environment variables** (see ENV_SETUP_GUIDE.md)

3. **Start coding!** 🎉

