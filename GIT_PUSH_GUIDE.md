# 🚀 Push to GitHub - Step by Step Guide

## Prerequisites
- Git installed on your computer
- GitHub account (create at https://github.com if you don't have one)

## Step-by-Step Instructions

### Step 1: Initialize Git Repository

Open your terminal in the project folder and run:

```bash
cd "c:\Users\Devidas\Downloads\happy-kitchen-plan-main\happy-kitchen-plan-main"
git init
```

### Step 2: Create .gitignore File

Make sure your `.gitignore` file includes these entries:

```
# Dependencies
node_modules/
/.pnp
.pnp.js

# Environment variables
.env
.env.local
.env.production

# Build outputs
/dist
/build

# OS files
.DS_Store
Thumbs.db

# IDE
.vscode/
.idea/

# Logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
```

### Step 3: Add All Files

```bash
git add .
```

### Step 4: Commit Your Changes

```bash
git commit -m "Initial commit: Happy Kitchen Plan with frontend/backend structure"
```

### Step 5: Create GitHub Repository

1. Go to https://github.com/new
2. Fill in the details:
   - **Repository name**: `happy-kitchen-plan` (or any name you prefer)
   - **Description**: `AI-powered meal planning application with frontend/backend separation`
   - Choose **Private** or **Public**
   - **DO NOT** initialize with README, .gitignore, or license
3. Click **Create repository**

### Step 6: Connect Local to GitHub

GitHub will show you commands. Copy your repository URL and run:

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

**Example:**
```bash
git remote add origin https://github.com/johndoe/happy-kitchen-plan.git
git branch -M main
git push -u origin main
```

### Step 7: Verify Upload

Go to your GitHub repository page and refresh. You should see all your files!

## 🔐 If Asked for Credentials

You'll need to authenticate with GitHub. You have two options:

### Option 1: GitHub CLI (Recommended)
```bash
# Install GitHub CLI first, then:
gh auth login
# Follow the prompts
```

### Option 2: Personal Access Token
1. Go to GitHub → Settings → Developer settings → Personal access tokens
2. Create a new token with `repo` permissions
3. Use the token as your password when pushing

## 📝 Useful Git Commands

```bash
# Check status
git status

# View changes
git diff

# Add specific files
git add filename.js

# Commit with message
git commit -m "Your message here"

# Push to GitHub
git push

# Pull latest changes
git pull

# View commit history
git log --oneline
```

## ✅ You're Done!

Your project is now on GitHub! 🎉

Next: Deploy to Netlify (see DEPLOY_TO_NETLIFY.md)
