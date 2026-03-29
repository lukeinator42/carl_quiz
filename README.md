# Canadian Amateur Radio License Basic Quiz

Spaced-repetition flashcard app for the Canadian Amateur Radio Basic Qualification exam. All 984 questions with English/French toggle.

## Quick Deploy to GitHub Pages

### Option A: Automatic (GitHub Actions — recommended)

1. Create a new repo on GitHub called `amat-basic-quiz` (or whatever you like)

2. Clone and push this project:
   ```bash
   cd amat-basic-quiz
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/amat-basic-quiz.git
   git push -u origin main
   ```

3. Enable GitHub Pages in your repo:
   - Go to **Settings → Pages**
   - Under **Source**, select **GitHub Actions**

4. The workflow will run automatically. Your site will be live at:
   ```
   https://YOUR_USERNAME.github.io/amat-basic-quiz/
   ```

> **If your repo name is different** from `amat-basic-quiz`, edit the `base` field in `vite.config.js` to match:
> ```js
> base: '/your-repo-name/',
> ```

### Option B: Manual deploy with gh-pages

1. Install dependencies:
   ```bash
   npm install
   ```

2. Build and deploy:
   ```bash
   npm run build
   npm run deploy
   ```

3. Enable GitHub Pages:
   - Go to **Settings → Pages**
   - Under **Source**, select **Deploy from a branch**
   - Choose the `gh-pages` branch

## Local Development

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`

## Features

- **984 questions** from the official AMAT Basic question bank
- **Spaced repetition** — wrong answers come back sooner
- **EN/FR toggle** — study in English or French
- **Keyboard shortcuts** — 1-4 to answer, Space to advance
- **Stats dashboard** — moving average score, coverage heatmap, section breakdown, most-missed questions
- **Progress saved** in localStorage (persists across sessions)
