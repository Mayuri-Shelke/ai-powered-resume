# 🔧 Fix Git Setup - Move from Backend to Root

You initialized git in the `backend/` folder, but it should be in the root `ai-powered-resume/` folder.

## ✅ Quick Fix Steps

### Step 1: Remove Git from Backend Folder

Open PowerShell or Command Prompt and run:

```bash
cd d:\ai_powered_resume\backend
Remove-Item -Recurse -Force .git
```

Or if using Command Prompt:
```bash
cd d:\ai_powered_resume\backend
rmdir /s /q .git
```

### Step 2: Initialize Git in Root Folder

```bash
cd d:\ai_powered_resume
git init
```

### Step 3: Create .gitignore (Already Created!)

The `.gitignore` file has been created in the root folder. It will ignore:
- `node_modules/`
- `.env` files
- Build files
- IDE files

### Step 4: Add All Files and Make Initial Commit

```bash
git add .
git commit -m "Initial commit: AI-Powered Resume Matcher"
```

### Step 5: (Optional) Connect to GitHub

If you want to push to GitHub:

```bash
# Create repository on GitHub first, then:
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

---

## 🎯 Complete Commands (Copy & Paste)

Run these commands in order:

```bash
# 1. Remove git from backend
cd d:\ai_powered_resume\backend
Remove-Item -Recurse -Force .git

# 2. Go to root and initialize git
cd d:\ai_powered_resume
git init

# 3. Add all files
git add .

# 4. Make initial commit
git commit -m "Initial commit: AI-Powered Resume Matcher"

# 5. (Optional) Check status
git status
```

---

## ✅ Verification

After running the commands, you should see:
- `.git/` folder in `d:\ai_powered_resume\` (root)
- No `.git/` folder in `backend/`
- `.gitignore` file in root
- All files tracked by git

Check with:
```bash
git status
```

You should see all your project files listed (except those in .gitignore).

---

## 🚨 Important Notes

1. **Don't commit `.env` files** - They're in `.gitignore` for security
2. **Commit `node_modules/` is ignored** - They're too large and can be reinstalled
3. **Your code is safe** - Removing `.git` from backend doesn't delete your code, just the git history

---

## 📝 What This Does

- **Before**: Git repo in `backend/` → Only backend tracked
- **After**: Git repo in root → Entire project tracked (backend + frontend + docs)

This is the correct structure for a monorepo project! 🎉

