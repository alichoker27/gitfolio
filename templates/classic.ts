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
    @keyframes fadeInSlide { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
    .page {
      max-width: 900px; margin: 2rem auto;
      background: white;
      box-shadow: 0 10px 40px rgba(0,0,0,0.08);
      display: grid;
      grid-template-columns: 280px 1fr;
      min-height: calc(100vh - 4rem);
      border-radius: 12px; overflow: hidden;
      animation: fadeInSlide 0.7s ease-out;
    }
    /* ── Sidebar ── */
    .sidebar {
      background: #1a2744; color: white; padding: 3rem 2rem; position: relative;
    }
    .sidebar::after {
      content: ""; position: absolute; top: 0; right: 0; width: 4px; height: 100%;
      background: linear-gradient(to bottom, #93b4e0, transparent); opacity: 0.3;
    }
    .sidebar h1 { font-size: 1.75rem; font-weight: 700; color: white; line-height: 1.2; }
    .sidebar .role { font-size: 0.85rem; color: #93b4e0; margin-top: 0.5rem; text-transform: uppercase; letter-spacing: 0.08em; }
    .sidebar .bio { margin-top: 1.5rem; font-size: 0.9rem; color: #b8cce4; font-family: "Segoe UI", sans-serif; line-height: 1.6; }
    .sidebar-section { margin-top: 2.5rem; }
    .sidebar-section h3 {
      font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.15em;
      color: #93b4e0; margin-bottom: 1rem; font-family: "Segoe UI", sans-serif;
      border-bottom: 1px solid #2d3f6b; padding-bottom: 0.5rem;
    }
    .sidebar .social { display: flex; flex-direction: column; gap: 0.75rem; }
    .sidebar .social a {
      font-size: 0.85rem; color: #93b4e0; text-decoration: none;
      font-family: "Segoe UI", sans-serif; transition: all 0.2s ease; display: inline-block;
    }
    .sidebar .social a:hover { color: white; transform: translateX(4px); }
    .sidebar .skills { display: flex; flex-wrap: wrap; gap: 0.5rem; }
    .sidebar .skill {
      font-size: 0.75rem; background: #2d3f6b; color: #93b4e0;
      padding: 0.3rem 0.75rem; border-radius: 4px; transition: all 0.2s ease;
      font-family: "Segoe UI", sans-serif; cursor: default;
    }
    .sidebar .skill:hover { background: #93b4e0; color: #1a2744; transform: translateY(-2px); }
    /* ── Main ── */
    .main { padding: 3rem 3rem; background: #fafbfc; }
    .main-section { margin-bottom: 3rem; }
    .main-section h2 {
      font-size: 1.25rem; font-weight: 700; color: #1a2744;
      border-bottom: 2px solid #1a2744; padding-bottom: 0.5rem; margin-bottom: 1.5rem;
      font-family: "Segoe UI", sans-serif; text-transform: uppercase; letter-spacing: 0.05em;
    }
    .project { margin-bottom: 2rem; padding: 1.75rem; background: white; border-radius: 8px; border: 1px solid #eef2f7; transition: all 0.3s ease; }
    .project:hover { border-color: #d1d9e6; box-shadow: 0 8px 24px -8px rgba(26, 39, 68, 0.15); transform: translateY(-3px); }
    .project-header { display: flex; justify-content: space-between; align-items: flex-start; }
    .project-title { font-size: 1.1rem; font-weight: 700; color: #1a2744; font-family: "Segoe UI", sans-serif; }
    .project-desc { margin-top: 0.5rem; font-size: 0.95rem; color: #555; font-family: "Segoe UI", sans-serif; }
    .project-stack { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 0.85rem; }
    .project-stack span {
      font-size: 0.75rem; background: #eef2f7; color: #1a2744; font-weight: 500;
      padding: 0.25rem 0.75rem; border-radius: 4px; font-family: "Segoe UI", sans-serif;
    }
    .project-links { display: flex; gap: 1.25rem; margin-top: 1rem; }
    .project-links a { 
      font-size: 0.875rem; color: #1a2744; font-family: "Segoe UI", sans-serif; 
      text-decoration: none; font-weight: 600; position: relative; padding-bottom: 2px;
    }
    .project-links a::after {
      content: ""; position: absolute; left: 0; bottom: 0; width: 0; height: 2px;
      background: #1a2744; transition: width 0.3s ease;
    }
    .project-links a:hover::after { width: 100%; }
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
