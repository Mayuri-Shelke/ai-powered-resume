# 🔐 Complete Guide: Getting All Environment Variables

This guide will walk you through getting each value needed for your `.env` file.

---

## 1. MongoDB Atlas (MONGO_URI) 🍃

### Step 1: Create MongoDB Atlas Account
1. Go to [https://www.mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Click **"Try Free"** or **"Sign Up"**
3. Create a free account (no credit card needed for free tier)

### Step 2: Create a Cluster
1. After login, click **"Build a Database"**
2. Choose **"M0 FREE"** tier (Free forever)
3. Select a cloud provider (AWS recommended) and region closest to you
4. Click **"Create"** (takes 3-5 minutes)

### Step 3: Create Database User
1. Go to **"Database Access"** (left sidebar)
2. Click **"Add New Database User"**
3. Choose **"Password"** authentication
4. Enter username (e.g., `resumeapp`) and password (save this!)
5. Set privileges to **"Atlas Admin"** (or "Read and write to any database")
6. Click **"Add User"**

### Step 4: Whitelist Your IP
1. Go to **"Network Access"** (left sidebar)
2. Click **"Add IP Address"**
3. Click **"Allow Access from Anywhere"** (for development) or add your IP
4. Click **"Confirm"**

### Step 5: Get Connection String
1. Go to **"Database"** (left sidebar)
2. Click **"Connect"** on your cluster
3. Choose **"Connect your application"**
4. Copy the connection string (looks like):
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
5. Replace `<username>` and `<password>` with your database user credentials
6. Add database name at the end: `...mongodb.net/ai_resume?retryWrites=true&w=majority`

**Your MONGO_URI will look like:**
```
MONGO_URI=mongodb+srv://resumeapp:yourpassword@cluster0.abc123.mongodb.net/ai_resume?retryWrites=true&w=majority
```

---

## 2. JWT_SECRET 🔑

This is just a random string. Generate it locally:

### Option A: Using Node.js (Recommended)
```bash
# In your terminal
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

This will output something like:
```
a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6
```

### Option B: Using Online Generator
1. Go to [https://randomkeygen.com/](https://randomkeygen.com/)
2. Copy any "CodeIgniter Encryption Keys" (64 characters)

### Option C: Just Make One Up
Any long random string works, minimum 32 characters:
```
JWT_SECRET=my_super_secret_jwt_key_for_ai_resume_app_2024_secure
```

**Your JWT_SECRET:**
```
JWT_SECRET=a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6q7r8s9t0u1v2w3x4y5z6
```

---

## 3. AWS S3 (File Storage) ☁️

### Step 1: Create AWS Account
1. Go to [https://aws.amazon.com/](https://aws.amazon.com/)
2. Click **"Create an AWS Account"**
3. Complete signup (requires credit card, but free tier available)

### Step 2: Create S3 Bucket
1. Login to AWS Console
2. Search for **"S3"** in the search bar
3. Click **"Create bucket"**
4. **Bucket name**: Choose unique name (e.g., `ai-resume-uploads-yourname`)
5. **Region**: Choose closest to you (e.g., `us-east-1`)
6. **Block Public Access**: Keep default (uncheck if you want public files)
7. Click **"Create bucket"**

### Step 3: Create IAM User (for API access)
1. Search for **"IAM"** in AWS Console
2. Click **"Users"** (left sidebar)
3. Click **"Create user"**
4. **User name**: `resume-app-s3-user`
5. Click **"Next"**

### Step 4: Attach Permissions
1. Select **"Attach policies directly"**
2. Search for **"S3"** and select:
   - `AmazonS3FullAccess` (for development)
   - OR create custom policy with only: `s3:PutObject`, `s3:GetObject`, `s3:DeleteObject`
3. Click **"Next"** → **"Create user"**

### Step 5: Create Access Keys
1. Click on the user you just created
2. Go to **"Security credentials"** tab
3. Scroll to **"Access keys"**
4. Click **"Create access key"**
5. Choose **"Application running outside AWS"**
6. Click **"Next"** → **"Create access key"**
7. **IMPORTANT**: Copy both:
   - **Access key ID** (starts with `AKIA...`)
   - **Secret access key** (click "Show" and copy - you can only see this once!)

**Your AWS values:**
```
AWS_ACCESS_KEY_ID=AKIAIOSFODNN7EXAMPLE
AWS_SECRET_ACCESS_KEY=wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY
AWS_REGION=us-east-1
S3_BUCKET=ai-resume-uploads-yourname
```

---

## 4. OpenAI API Key 🤖

### Step 1: Create OpenAI Account
1. Go to [https://platform.openai.com/](https://platform.openai.com/)
2. Click **"Sign Up"** or **"Log In"**

### Step 2: Add Payment Method (Required)
1. Go to **"Settings"** → **"Billing"**
2. Click **"Add payment method"**
3. Add credit card (you get $5 free credit to start)

### Step 3: Create API Key
1. Go to **"API keys"** (left sidebar or [direct link](https://platform.openai.com/api-keys))
2. Click **"Create new secret key"**
3. Give it a name (e.g., "Resume App")
4. Click **"Create secret key"**
5. **IMPORTANT**: Copy the key immediately (starts with `sk-...`) - you can only see it once!

**Your OpenAI key:**
```
OPENAI_API_KEY=sk-proj-abc123def456ghi789jkl012mno345pqr678stu901vwx234yz
```

---

## 5. Other Values (Simple) ⚙️

These are straightforward:

```env
# Server port (default 4000)
PORT=4000

# Environment (development or production)
NODE_ENV=development

# Frontend URL (where your React app runs)
CLIENT_URL=http://localhost:5173

# Redis (Optional - only if using background workers)
# Leave empty or use: redis://localhost:6379
REDIS_URL=
```

---

## 📝 Complete .env File Template

Create `backend/.env` with all values:

```env
# Server Configuration
PORT=4000
NODE_ENV=development
CLIENT_URL=http://localhost:5173

# MongoDB Atlas
MONGO_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/ai_resume?retryWrites=true&w=majority

# JWT Secret (generate with: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))")
JWT_SECRET=your_generated_secret_key_here_min_32_chars

# AWS S3
AWS_ACCESS_KEY_ID=AKIAIOSFODNN7EXAMPLE
AWS_SECRET_ACCESS_KEY=wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY
AWS_REGION=us-east-1
S3_BUCKET=your-bucket-name

# OpenAI
OPENAI_API_KEY=sk-proj-your-actual-key-here

# Redis (Optional)
REDIS_URL=
```

---

## 🚀 Quick Start (Minimum Required)

To just test if the server starts, you only need:

```env
PORT=4000
MONGO_URI=your_mongodb_uri
JWT_SECRET=any_random_string_min_32_chars
```

The AWS and OpenAI keys are only needed when you actually:
- Upload a resume (needs AWS S3)
- Analyze resume with AI (needs OpenAI)

---

## 💡 Tips

1. **Never commit `.env` to Git** - It's already in `.gitignore`
2. **Keep secrets safe** - Don't share your `.env` file
3. **Free tiers available**:
   - MongoDB Atlas: Free M0 cluster
   - AWS S3: 5GB free storage for 12 months
   - OpenAI: $5 free credit to start
4. **Test incrementally**: Start with MongoDB, then add AWS, then OpenAI

---

## ❓ Troubleshooting

### MongoDB Connection Issues
- Check if IP is whitelisted in Network Access
- Verify username/password in connection string
- Ensure cluster is running (not paused)

### AWS S3 Issues
- Verify bucket name matches exactly
- Check IAM user has S3 permissions
- Ensure region matches bucket region

### OpenAI API Issues
- Check if you have credits/billing set up
- Verify API key is correct (starts with `sk-`)
- Check rate limits if getting errors

---

## 🎯 Next Steps

Once you have your `.env` file:
1. Save it in `backend/.env`
2. Run `cd backend && npm run dev`
3. You should see: `API listening on 4000` ✅



