# ImmiViz - Complete Developer Guide

This guide covers everything you need to work on ImmiViz locally, use version control, debug, and deploy.

---

## Table of Contents

1. [Project Location & Structure](#project-location--structure)
2. [Git Version Control](#git-version-control)
3. [Local Development Workflow](#local-development-workflow)
4. [VS Code Setup & Debugging](#vs-code-setup--debugging)
5. [Making Changes](#making-changes)
6. [Deploying to Web](#deploying-to-web)
7. [Troubleshooting](#troubleshooting)

---

## 1. Project Location & Structure

### Finding Your Project

Your project is located at:
```
/Users/vivdisha/.claude-worktrees/ImmiViz Project/busy-bartik
```

**This is a git worktree**, which is a separate working copy of your repository.

### Opening in VS Code

**Method 1: From Claude Code Chat**
- Click the VS Code button in the Claude Code chat window
- This will open the project automatically

**Method 2: From Terminal**
```bash
# Navigate to project
cd "/Users/vivdisha/.claude-worktrees/ImmiViz Project/busy-bartik"

# Open in VS Code
code .
```

**Method 3: From VS Code**
- File → Open Folder
- Navigate to: `/Users/vivdisha/.claude-worktrees/ImmiViz Project/busy-bartik`
- Click "Open"

### Project Structure
```
immiviz/
├── .git/                      # Git version control (hidden)
├── node_modules/              # Dependencies (auto-generated, don't edit)
├── src/                       # YOUR CODE LIVES HERE
│   ├── components/            # React components
│   │   ├── BoardGame.jsx
│   │   ├── Sidebar.jsx
│   │   └── StageInteraction.jsx
│   ├── data/
│   │   └── immigrationData.js # Immigration pathway data
│   ├── store/
│   │   └── journeyStore.js    # State management
│   ├── styles/
│   │   └── index.css
│   ├── App.jsx                # Main app component
│   └── main.jsx               # Entry point
├── public/                    # Static assets
├── index.html                 # HTML template
├── package.json               # Dependencies & scripts
├── vite.config.js             # Build configuration
├── tailwind.config.js         # Styling configuration
└── README.md                  # Documentation
```

**Key Files You'll Edit:**
- `src/components/*.jsx` - UI components
- `src/data/immigrationData.js` - Immigration data
- `src/store/journeyStore.js` - State management
- `src/App.jsx` - Main app logic

---

## 2. Git Version Control

### Understanding Your Setup

You're using a **git worktree** which is a feature of Git that allows you to have multiple working directories from the same repository.

**Your main repository is at:**
```
/Users/vivdisha/.claude-worktrees/ImmiViz Project/busy-bartik
```

**Your branch name is:**
```
busy-bartik
```

### Step-by-Step: Committing Your Code to Git

#### Step 1: Check What Changed
```bash
# See what files have changed
git status

# See detailed changes in files
git diff
```

#### Step 2: Stage Your Changes
```bash
# Add all changes
git add .

# OR add specific files
git add src/components/BoardGame.jsx
git add src/data/immigrationData.js
```

#### Step 3: Commit Your Changes
```bash
# Commit with a descriptive message
git commit -m "Initial ImmiViz prototype with F1->H1B->GC pathway"
```

**Good commit message examples:**
- `"Add H-1B lottery visualization with real odds"`
- `"Fix sidebar cost calculation bug"`
- `"Update India pathway with 2024 USCIS data"`
- `"Improve board game layout for mobile"`

#### Step 4: View Your Commit History
```bash
# See all commits
git log

# See last 5 commits (prettier)
git log --oneline -5
```

### Step-by-Step: Pushing to GitHub

#### Option A: If You DON'T Have a GitHub Repo Yet

1. **Create a new repository on GitHub:**
   - Go to https://github.com
   - Click the "+" in top right → "New repository"
   - Name it: `immiviz` (or whatever you prefer)
   - Don't initialize with README (we already have code)
   - Click "Create repository"

2. **Connect your local code to GitHub:**
```bash
# Add GitHub as remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/immiviz.git

# Push your branch to GitHub
git push -u origin busy-bartik

# If you want this as your main branch
git branch -M main
git push -u origin main
```

3. **Enter GitHub credentials when prompted**
   - Username: your GitHub username
   - Password: **Personal Access Token** (not your password!)
   - To create a token: GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic) → Generate new token

#### Option B: If You Already Have a GitHub Repo

```bash
# Check your remote
git remote -v

# Push to GitHub
git push

# Or specify branch
git push origin busy-bartik
```

### Daily Git Workflow

```bash
# 1. Start working - check status
git status

# 2. Make your changes in VS Code
# ... edit files ...

# 3. See what changed
git status
git diff

# 4. Stage changes
git add .

# 5. Commit with message
git commit -m "Describe what you changed"

# 6. Push to GitHub
git push

# 7. Repeat!
```

### Creating a New Branch for Features

```bash
# Create and switch to new branch
git checkout -b feature/add-china-pathway

# Work on your changes
# ... edit files ...

# Commit
git add .
git commit -m "Add China immigration pathway"

# Push new branch
git push -u origin feature/add-china-pathway

# Switch back to main branch
git checkout busy-bartik
```

---

## 3. Local Development Workflow

### Starting the Development Server

**You have TWO options:**

#### Option A: From Terminal (Recommended)

1. **Open Terminal in VS Code:**
   - View → Terminal (or Cmd+`)
   - Make sure you're in the project directory

2. **Start the server:**
```bash
npm run dev
```

3. **You'll see:**
```
VITE v5.4.21  ready in 696 ms
➜  Local:   http://localhost:5173/
```

4. **Open browser to:** `http://localhost:5173/`

5. **The server stays running** - you'll see logs in terminal

6. **To stop the server:** Press `Ctrl+C` in terminal

#### Option B: From VS Code Tasks

1. Create `.vscode/tasks.json`:
```json
{
  "version": "2.0.0",
  "tasks": [
    {
      "label": "Start Dev Server",
      "type": "npm",
      "script": "dev",
      "problemMatcher": [],
      "presentation": {
        "reveal": "always",
        "panel": "new"
      }
    }
  ]
}
```

2. Run: Terminal → Run Task → "Start Dev Server"

### Making Changes - Hot Reload

**The magic of Vite:**

1. Start dev server: `npm run dev`
2. Open browser: `http://localhost:5173/`
3. Edit any file in `src/`
4. **Save the file** (Cmd+S)
5. **Browser automatically updates!** (Hot Module Replacement)

**Example workflow:**
```
1. Server running ✓
2. Browser open at localhost:5173 ✓
3. Edit src/components/BoardGame.jsx
4. Save (Cmd+S)
5. See changes instantly in browser! 🎉
```

### Common Commands

```bash
# Install dependencies (first time or after pulling changes)
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Check for outdated packages
npm outdated

# Update packages
npm update
```

### Managing Multiple Terminal Windows

**Best practice:**

1. **Terminal 1:** Dev server (keep running)
   ```bash
   npm run dev
   ```

2. **Terminal 2:** Git commands
   ```bash
   git status
   git add .
   git commit -m "message"
   ```

3. **Terminal 3:** Other tasks (optional)
   ```bash
   npm install new-package
   ```

**In VS Code:**
- Click "+" in terminal panel to open new terminal
- Click split icon to split terminal
- Use dropdown to switch between terminals

---

## 4. VS Code Setup & Debugging

### Essential VS Code Extensions

Install these for the best experience:

1. **ES7+ React/Redux/React-Native snippets**
   - Quick React component snippets

2. **Tailwind CSS IntelliSense**
   - Auto-complete for Tailwind classes

3. **ESLint**
   - Code quality and error detection

4. **Prettier - Code formatter**
   - Auto-format your code

5. **Auto Rename Tag**
   - Automatically rename paired HTML/JSX tags

6. **Path Intellisense**
   - Auto-complete file paths

**To install:**
- View → Extensions (Cmd+Shift+X)
- Search and click "Install"

### Setting Up Debugging

#### Step 1: Create VS Code Debug Configuration

Create `.vscode/launch.json`:

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "chrome",
      "request": "launch",
      "name": "Launch Chrome against localhost",
      "url": "http://localhost:5173",
      "webRoot": "${workspaceFolder}/src",
      "sourceMaps": true,
      "sourceMapPathOverrides": {
        "webpack:///src/*": "${webRoot}/*"
      }
    },
    {
      "type": "chrome",
      "request": "attach",
      "name": "Attach to Chrome",
      "port": 9222,
      "webRoot": "${workspaceFolder}/src"
    }
  ]
}
```

#### Step 2: Add Breakpoints

1. **Open a file** (e.g., `src/components/StageInteraction.jsx`)
2. **Click in the gutter** (left of line numbers) on the line you want to pause at
3. **A red dot appears** - that's your breakpoint!
4. **Try adding one at:**
   - Line where you handle button clicks
   - Line where lottery happens
   - Line where time progresses

#### Step 3: Start Debugging

**Method 1: Launch Chrome (Easier)**

1. Make sure dev server is running (`npm run dev`)
2. Go to Run & Debug view (Cmd+Shift+D)
3. Select "Launch Chrome against localhost"
4. Click green play button
5. Chrome opens with debugger attached
6. Click around in your app
7. **Code execution pauses at breakpoints!**

**Method 2: Attach to Existing Chrome**

1. Close all Chrome windows
2. Start Chrome with debugging:
```bash
/Applications/Google\ Chrome.app/Contents/MacOS/Google\ Chrome --remote-debugging-port=9222
```
3. In VS Code: Run → Start Debugging → "Attach to Chrome"
4. Navigate to `localhost:5173`

#### Step 4: Using the Debugger

**When code pauses at breakpoint:**

1. **Variables panel (left):** See all variable values
2. **Watch panel:** Add expressions to watch
3. **Call Stack:** See function call chain
4. **Debug toolbar:**
   - Continue (F5): Resume execution
   - Step Over (F10): Next line
   - Step Into (F11): Go into function
   - Step Out (Shift+F11): Exit function
   - Restart: Reload page
   - Stop: Disconnect debugger

**Hover over variables** to see their values!

### Console Debugging (Simpler Alternative)

**Add console.logs to track flow:**

```javascript
// In StageInteraction.jsx
const handleChoice = (choice) => {
  console.log('🎯 User clicked choice:', choice);
  console.log('📍 Current stage:', currentStage);

  if (choice.next) {
    console.log('➡️ Moving to stage:', choice.next);
    moveToStage(choice.next);
  }
};
```

**Then:**
1. Open browser DevTools (F12 or Cmd+Option+I)
2. Go to Console tab
3. Click around in your app
4. See console.logs appear!

**Pro tip:** Use emojis to make logs easier to spot! 🎉

### React DevTools (Essential!)

1. **Install React DevTools extension:**
   - Chrome: https://chrome.google.com/webstore (search "React DevTools")
   - Firefox: https://addons.mozilla.org

2. **Use it:**
   - Open DevTools (F12)
   - Click "Components" tab
   - **See your component tree!**
   - Click any component to see its props and state
   - Edit props/state in real-time to test

3. **Profiler tab:**
   - Record interactions
   - See which components re-render
   - Optimize performance

---

## 5. Making Changes

### Workflow for Adding a Feature

Let's say you want to **add a cost breakdown modal**.

#### Step 1: Create a Git Branch
```bash
git checkout -b feature/cost-breakdown-modal
```

#### Step 2: Make Your Changes

**Create new component:**
```bash
# In VS Code, create new file:
src/components/CostBreakdown.jsx
```

**Edit existing files:**
- Modify `src/App.jsx` to import and use it
- Update `src/store/journeyStore.js` if needed

#### Step 3: Test Locally

```bash
# Server should be running
npm run dev

# Open browser, test the feature
# Check console for errors (F12)
```

#### Step 4: Commit Your Changes

```bash
# Check what changed
git status
git diff

# Stage changes
git add src/components/CostBreakdown.jsx
git add src/App.jsx

# Commit
git commit -m "Add cost breakdown modal with detailed fee list"

# Push to GitHub
git push -u origin feature/cost-breakdown-modal
```

#### Step 5: Merge to Main (When Ready)

```bash
# Switch to main branch
git checkout busy-bartik

# Merge your feature
git merge feature/cost-breakdown-modal

# Push to GitHub
git push

# Delete feature branch (optional)
git branch -d feature/cost-breakdown-modal
```

### Quick Fixes Workflow

For small changes:

```bash
# Make change directly on main branch
# Edit file in VS Code
# Save

# Commit immediately
git add .
git commit -m "Fix typo in H-1B lottery message"
git push
```

### Undoing Changes

**Undo uncommitted changes:**
```bash
# Undo changes to specific file
git restore src/components/BoardGame.jsx

# Undo ALL uncommitted changes
git restore .
```

**Undo last commit (but keep changes):**
```bash
git reset --soft HEAD~1
```

**Undo last commit (discard changes):**
```bash
git reset --hard HEAD~1
```

---

## 6. Deploying to Web

### Option 1: Vercel (Recommended - Easiest)

**Vercel is perfect for Vite/React apps and it's FREE!**

#### Step 1: Push to GitHub (if not done)
```bash
git add .
git commit -m "Prepare for deployment"
git push
```

#### Step 2: Deploy to Vercel

1. Go to https://vercel.com
2. Sign up with GitHub
3. Click "Add New Project"
4. Import your GitHub repository
5. **Configure:**
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. Click "Deploy"

**Done!** You'll get a URL like: `https://immiviz.vercel.app`

#### Step 3: Auto-Deploy on Push

**Every time you push to GitHub, Vercel auto-deploys!**

```bash
# Make change
# Edit files
git add .
git commit -m "Update India pathway data"
git push

# Vercel automatically rebuilds and deploys! 🎉
```

### Option 2: Netlify

1. Go to https://netlify.com
2. Sign up with GitHub
3. Click "Add new site" → "Import an existing project"
4. Choose GitHub → Select your repo
5. **Build settings:**
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Deploy!

### Option 3: GitHub Pages

```bash
# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json scripts:
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"

# Update vite.config.js:
export default defineConfig({
  base: '/immiviz/',  // your repo name
  plugins: [react()],
})

# Deploy
npm run deploy
```

Visit: `https://YOUR_USERNAME.github.io/immiviz/`

### Updating Your Deployed Site

**With Vercel/Netlify (automatic):**
```bash
git add .
git commit -m "Your changes"
git push
# Done! Auto-deploys in ~2 minutes
```

**With GitHub Pages (manual):**
```bash
npm run deploy
```

---

## 7. Troubleshooting

### Server Won't Start

**Error: Port 5173 already in use**
```bash
# Find and kill the process
lsof -ti:5173 | xargs kill -9

# Or use different port
npm run dev -- --port 3000
```

**Error: Module not found**
```bash
# Clear and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Changes Not Showing

1. **Hard refresh browser:** Cmd+Shift+R
2. **Clear browser cache:** DevTools → Network → Disable cache
3. **Restart dev server:** Ctrl+C then `npm run dev`

### Git Issues

**Merge conflicts:**
```bash
# See conflicted files
git status

# Open files, look for <<<<<<< ======= >>>>>>>
# Edit to keep what you want
# Then:
git add .
git commit -m "Resolve merge conflict"
```

**Forgot to commit before pulling:**
```bash
# Stash your changes
git stash

# Pull updates
git pull

# Reapply your changes
git stash pop
```

### Debugging Not Working

1. **Check dev server is running:** `npm run dev`
2. **Check URL is correct:** `http://localhost:5173`
3. **Check Chrome is launched with debugging**
4. **Try console.log instead:** Simpler and always works!

---

## Quick Reference Card

### Terminal Commands You'll Use Daily

```bash
# Navigate to project
cd "/Users/vivdisha/.claude-worktrees/ImmiViz Project/busy-bartik"

# Start dev server
npm run dev

# Git workflow
git status
git add .
git commit -m "message"
git push

# Install new package
npm install package-name
```

### VS Code Shortcuts

- **Cmd+P:** Quick file open
- **Cmd+Shift+F:** Search in all files
- **Cmd+B:** Toggle sidebar
- **Cmd+`:** Toggle terminal
- **Cmd+/:** Comment/uncomment line
- **Cmd+D:** Select next occurrence
- **Cmd+Shift+L:** Select all occurrences
- **Alt+Up/Down:** Move line up/down
- **Alt+Shift+Up/Down:** Copy line up/down

### Browser DevTools

- **F12 or Cmd+Option+I:** Open DevTools
- **Cmd+Shift+C:** Element inspector
- **Console tab:** See console.logs
- **Components tab:** React DevTools
- **Network tab:** See API calls

---

## Need Help?

- **Vite docs:** https://vitejs.dev
- **React docs:** https://react.dev
- **Tailwind docs:** https://tailwindcss.com
- **Git docs:** https://git-scm.com/doc
- **Vercel docs:** https://vercel.com/docs

---

**You're all set!** Happy coding! 🚀
