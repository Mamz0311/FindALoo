# FindALoo - Setup Guide for Beginners

## Prerequisites
1. Install Node.js from https://nodejs.org (choose LTS version)
2. Install VS Code from https://code.visualstudio.com
3. Install Git from https://git-scm.com
4. Create a GitHub account at https://github.com

## Step 1: Open the Project in VS Code
1. Open VS Code
2. Go to File > Open Folder
3. Select the "findaloo" folder
4. Open the terminal: Terminal > New Terminal (or press Ctrl + `)

## Step 2: Install Dependencies
In the terminal, type:
  npm install
(Press Enter and wait for it to finish - may take 1-2 minutes)

## Step 3: Set Up the Database
Run these commands one by one:
  npx prisma db push
  npx tsx prisma/seed.ts

## Step 4: Run the App
  npm run dev
Then open your browser and go to http://localhost:3000

## Step 5: Upload to GitHub
1. Create a new repository at https://github.com/new
   - Name it "findaloo"
   - Keep it Public
   - Do NOT check "Add a README"
   - Click "Create repository"
2. In VS Code terminal, run these commands one by one:
   git init
   git add .
   git commit -m "Initial commit: FindALoo app"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/findaloo.git
   git push -u origin main
   (Replace YOUR_USERNAME with your actual GitHub username)

## Step 6: Deploy on Vercel (FREE!)
1. Go to https://vercel.com and sign up with your GitHub account
2. Click "Add New Project"
3. Find and select "findaloo" from your repositories
4. Click "Deploy" - that's it!
5. Your app will be live at findaloo-xxxx.vercel.app

## Troubleshooting
- "npm install fails" -> Make sure Node.js is installed. Restart VS Code.
- "prisma error" -> Run "npx prisma generate" first
- "git push fails" -> Make sure you created the GitHub repo first
- "port 3000 in use" -> Your app is already running! Open localhost:3000
