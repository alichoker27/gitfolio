/**
 * templates/classic.ts
 * ─────────────────────────────────────────────────────────────
 * Classic professional theme — navy sidebar, clean layout.
 * Best for senior developers, job applications, and corporate roles.
 */

export const classicTemplate = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{{NAME}} — Portfolio</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: "Georgia", "Times New Roman", serif;
      background: #f4f4f0;
      color: #2c2c2c;
      line-height: 1.7;
    }
    .page {
      max-width: 900px; margin: 2rem auto;
      background: white;
      box-shadow: 0 2px 20px rgba(0,0,0,0.1);
      display: grid;
      grid-template-columns: 280px 1fr;
      min-height: 100vh;
    }
    /* ── Sidebar ── */
    .sidebar {
      background: #1a2744;
      color: white;
      padding: 2.5rem 1.75rem;
    }
    .sidebar h1 { font-size: 1.6rem; font-weight: 700; color: white; line-height: 1.3; }
    .sidebar .role { font-size: 0.85rem; color: #93b4e0; margin-top: 0.4rem; text-transform: uppercase; letter-spacing: 0.08em; }
    .sidebar .bio { margin-top: 1.5rem; font-size: 0.875rem; color: #b8cce4; font-family: "Segoe UI", sans-serif; line-height: 1.6; }
    .sidebar-section { margin-top: 2rem; }
    .sidebar-section h3 {
      font-size: 0.7rem; text-transform: uppercase; letter-spacing: 0.15em;
      color: #93b4e0; margin-bottom: 0.75rem; font-family: "Segoe UI", sans-serif;
      border-bottom: 1px solid #2d3f6b; padding-bottom: 0.4rem;
    }
    .sidebar .social { display: flex; flex-direction: column; gap: 0.5rem; }
    .sidebar .social a {
      font-size: 0.85rem; color: #93b4e0; text-decoration: none;
      font-family: "Segoe UI", sans-serif;
    }
    .sidebar .social a:hover { color: white; }
    .sidebar .skills { display: flex; flex-wrap: wrap; gap: 0.4rem; }
    .sidebar .skill {
      font-size: 0.75rem; background: #2d3f6b; color: #93b4e0;
      padding: 0.25rem 0.6rem; border-radius: 3px;
      font-family: "Segoe UI", sans-serif;
    }
    /* ── Main ── */
    .main { padding: 2.5rem 2.5rem; }
    .main-section { margin-bottom: 2.5rem; }
    .main-section h2 {
      font-size: 1.1rem; font-weight: 700; color: #1a2744;
      border-bottom: 2px solid #1a2744; padding-bottom: 0.4rem; margin-bottom: 1.25rem;
      font-family: "Segoe UI", sans-serif; text-transform: uppercase;
      letter-spacing: 0.05em;
    }
    .project { margin-bottom: 1.75rem; }
    .project-header { display: flex; justify-content: space-between; align-items: flex-start; }
    .project-title { font-size: 1rem; font-weight: 700; color: #1a2744; font-family: "Segoe UI", sans-serif; }
    .project-desc { margin-top: 0.4rem; font-size: 0.875rem; color: #555; font-family: "Segoe UI", sans-serif; }
    .project-stack { display: flex; flex-wrap: wrap; gap: 0.4rem; margin-top: 0.6rem; }
    .project-stack span {
      font-size: 0.75rem; background: #eef2f7; color: #1a2744;
      padding: 0.2rem 0.6rem; border-radius: 3px; font-family: "Segoe UI", sans-serif;
    }
    .project-links { display: flex; gap: 1rem; margin-top: 0.6rem; }
    .project-links a { font-size: 0.85rem; color: #1a2744; font-family: "Segoe UI", sans-serif; }
    .project-links a:hover { text-decoration: underline; }
    @media (max-width: 640px) {
      .page { grid-template-columns: 1fr; }
      .sidebar { padding: 2rem 1.25rem; }
    }
    {{CUSTOM_CSS}}
  </style>
</head>
<body>
  <div class="page">
    <aside class="sidebar">
      <h1>{{NAME}}</h1>
      <div class="role">{{TITLE}}</div>
      <p class="bio">{{BIO}}</p>
      <div class="sidebar-section">
        <h3>Skills</h3>
        <div class="skills">{{SKILLS}}</div>
      </div>
      <div class="sidebar-section">
        <h3>Connect</h3>
        <div class="social">{{SOCIAL}}</div>
      </div>
    </aside>
    <main class="main">
      <div class="main-section">
        <h2>Projects</h2>
        {{PROJECTS}}
      </div>
    </main>
  </div>
</body>
</html>`;
