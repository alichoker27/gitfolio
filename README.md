# 🚀 Portfolio Builder

> **Developed by Ali Youssef Choker** — Software Engineer & Computer Scientist, Lebanese International University

---

## 👨‍💻 About the Developer

This platform was designed and built by **Ali Youssef Choker**, a Software Engineer and Computer Scientist graduated from the **Lebanese International University (LIU)**, with hands-on experience building modern, scalable web applications using the latest technologies.

Portfolio Builder was created with a clear mission in mind: to help **fresh graduates**, **undergraduate students**, and **aspiring entrepreneurs** build their first professional portfolio easily, highlight their abilities, and present themselves confidently to the world without needing to write a single line of code.

Because everyone deserves a chance to be seen. And your first impression on the internet should be as strong as your skills.

---

## 🌟 What is Portfolio Builder?

Portfolio Builder is a free web application that lets any developer beginner or experienced create and deploy a professional portfolio website in minutes.

**No coding. No servers. No cost. Just your story, live on the internet.**

---

## ✨ Features

- ⚡ **Live Preview** — See your portfolio update in real-time as you type — zero delay
- 🎨 **4 Beautiful Themes** — Minimal, Dark, Gradient, and Classic — all fully responsive
- 🚀 **One-Click Deploy** — Deploy directly to GitHub Pages via the GitHub API
- 💾 **Auto-Save** — Your progress saves automatically every 3 seconds
- 📊 **Deployment History** — Track all past deployments with live URLs and commit SHAs
- 🎨 **Custom CSS** — Override any theme with your own custom styles
- 📱 **Fully Responsive** — Works perfectly on mobile, tablet, and desktop

---

## 🛠️ Tech Stack

| Layer             | Technology                            |
| ----------------- | ------------------------------------- |
| Framework         | Next.js 15.5 (App Router + Turbopack) |
| Authentication    | Auth.js v5 (GitHub OAuth)             |
| Database          | MongoDB Atlas                         |
| Styling           | Tailwind CSS v4                       |
| Validation        | Zod v4                                |
| Deployment        | Vercel                                |
| Portfolio Hosting | GitHub Pages                          |

---

## 🚀 User Guide — From Zero to Live Portfolio

### Step 1 — Visit the App

Open your browser and go to:

```
https://portfolio-builder-fawn.vercel.app
```

You will land on the home page with a hero section and feature overview.

---

### Step 2 — Sign In with GitHub

1. Click **"Build my portfolio"** or **"Get Started"**
2. You will be redirected to the login page
3. Click **"Continue with GitHub"**
4. GitHub will open and ask you to authorize **Portfolio Builder**
5. The app requests **repo access** — this is required to deploy your portfolio to GitHub Pages
6. Click **"Authorize"**
7. You will be automatically redirected to the **Builder** page

> You must have a GitHub account. If you do not have one, create a free account at github.com before continuing.

---

### Step 3 — Fill in Your Basic Info

You are now on the split-screen builder. Left side is your form. Right side is the live preview.

You will start on **Step 1: Basic Info**:

| Field     | Example                                                                    |
| --------- | -------------------------------------------------------------------------- |
| Full Name | Ali Youssef Choker                                                         |
| Job Title | Full Stack Developer                                                       |
| Bio       | A passionate developer with experience building modern web applications... |

Watch the right side update live as you type.

Click **"Next"** when done.

---

### Step 4 — Add Your Skills

You are now on **Step 2: Skills**:

1. Type a skill in the input field — e.g. TypeScript
2. Press Enter or click Add
3. The skill appears as a blue tag
4. Repeat for all your skills — up to 30
5. To remove a skill click the x next to it

Click **"Next"** when done.

---

### Step 5 — Add Your Projects

You are now on **Step 3: Projects**:

| Field           | Description                             |
| --------------- | --------------------------------------- |
| Project Title   | Name of your project                    |
| Description     | What it does and what problem it solves |
| Live Demo URL   | Link to the live version (optional)     |
| GitHub Repo URL | Link to the source code (optional)      |
| Tech Stack      | Technologies used — add one by one      |

Click **"+ Add Project"** after filling each one. Repeat for up to 10 projects.

Click **"Next"** when done.

---

### Step 6 — Add Your Social Links

You are now on **Step 4: Social**:

| Field            | Example                              |
| ---------------- | ------------------------------------ |
| GitHub           | https://github.com/yourusername      |
| LinkedIn         | https://linkedin.com/in/yourusername |
| Twitter / X      | https://twitter.com/yourusername     |
| Personal Website | https://yourwebsite.com              |

All fields are optional. Only filled links will appear on your portfolio.

Click **"Next"** when done.

---

### Step 7 — Choose Your Theme

You are now on **Step 5: Theme**:

| Theme    | Style                                         | Best For                          |
| -------- | --------------------------------------------- | --------------------------------- |
| Minimal  | Clean white, typography-focused               | Backend and full-stack developers |
| Dark     | Dark background, neon accents, monospace font | All developers — most popular     |
| Gradient | Colorful hero, modern card design             | Frontend and UI/UX developers     |
| Classic  | Navy sidebar, professional layout             | Senior and enterprise developers  |

Click any theme card — the preview updates instantly on the right side.

Optionally add custom CSS at the bottom to override theme styles.

---

### Step 8 — Save Your Portfolio

Click **"Save"** at the bottom of the form.

- You will see a green Saved confirmation
- Your data is stored securely in the database
- You can close the browser and come back anytime — your data is always saved
- The form also auto-saves every 3 seconds while you are typing

---

### Step 9 — Deploy to GitHub Pages

Look at the bottom right of the screen:

1. Click the **"Deploy to GitHub Pages"** button
2. Watch the status update in real time:
   - Generating portfolio HTML
   - Connecting to GitHub
   - Success
3. Your live URL appears:

```
https://yourusername.github.io/my-portfolio
```

4. Click the URL — your portfolio is live on the internet

> GitHub Pages takes up to 60 seconds to go live after the first deployment. If you see a 404 error, wait 1 minute and refresh the page.

---

### Step 10 — View Your Deployment History

Click **"Deployments"** in the top navigation bar.

You will see all your past deployments including status, repository name, live URL, date and time, and git commit SHA.

Click **"Open"** on any deployment to visit the live portfolio directly.

---

### Step 11 — Update and Redeploy

1. Go back to Builder
2. Make any changes — preview updates live
3. Click Save
4. Click Deploy to GitHub Pages again
5. The same repository gets updated automatically
6. Changes go live within 60 seconds

---

## 🔒 Privacy and Security

- Your GitHub token is stored server-side only — never sent to the browser
- Authentication is handled entirely by GitHub OAuth — no passwords stored
- Your portfolio data is stored in a private MongoDB Atlas database
- Environment variables with credentials are never committed to any public repository

---

## 💡 Tips for a Great Portfolio

- Keep your bio concise — 2 to 4 sentences works best
- Add 4 to 6 skills — quality over quantity
- Include 2 to 3 projects with live demo or GitHub links
- Use the Dark theme — most popular among developers
- Always add your GitHub and LinkedIn — recruiters look for these first
- Redeploy after every major update — keep your portfolio fresh

---

## 🆓 Is it Really Free?

Yes — completely free:

| Service               | Free Tier                    |
| --------------------- | ---------------------------- |
| Portfolio Builder App | Free forever                 |
| GitHub Pages          | Free for public repositories |
| MongoDB Atlas         | 512MB free forever           |
| Vercel                | Free hobby tier              |
| GitHub OAuth          | Free                         |

---

## 📬 Contact the Developer

Built with passion by **Ali Youssef Choker**

- Lebanese International University — Computer Science
- Software Engineer — Full Stack Developer
- GitHub: https://github.com/alichoker27

---

## 📄 License

This project is open source and available under the MIT License.

---

_"Your first impression on the internet should be as strong as your skills."_

— Ali Youssef Choker
