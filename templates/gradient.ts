/**
 * templates/gradient.ts
 * ─────────────────────────────────────────────────────────────
 * Modern gradient theme — colorful hero, glassmorphism cards.
 * Eye-catching and modern. Great for frontend developers.
 */

export const gradientTemplate = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{{NAME}} — Portfolio</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: "Segoe UI", system-ui, sans-serif;
      background: #f8fafc;
      color: #1e293b;
      line-height: 1.7;
    }
    .hero {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
      padding: 5rem 1rem;
      text-align: center;
      color: white;
    }
    .avatar-placeholder {
      width: 80px; height: 80px; border-radius: 50%;
      background: rgba(255,255,255,0.3);
      margin: 0 auto 1.5rem;
      display: flex; align-items: center; justify-content: center;
      font-size: 2rem; font-weight: 700; color: white;
      border: 3px solid rgba(255,255,255,0.5);
    }
    .hero h1 { font-size: 2.75rem; font-weight: 800; letter-spacing: -0.03em; }
    .hero .role {
      font-size: 1.1rem; opacity: 0.9; margin-top: 0.5rem;
      background: rgba(255,255,255,0.2); display: inline-block;
      padding: 0.3rem 1rem; border-radius: 20px; margin-top: 0.75rem;
    }
    .hero .bio { max-width: 600px; margin: 1.25rem auto 0; opacity: 0.9; font-size: 1rem; }
    .container { max-width: 800px; margin: 0 auto; padding: 3rem 1rem; }
    section { margin-bottom: 3rem; }
    section h2 {
      font-size: 1.5rem; font-weight: 700; color: #1e293b;
      margin-bottom: 1.5rem; position: relative; padding-left: 1rem;
    }
    section h2::before {
      content: ""; position: absolute; left: 0; top: 50%;
      transform: translateY(-50%); width: 4px; height: 1.5rem;
      background: linear-gradient(to bottom, #667eea, #764ba2);
      border-radius: 2px;
    }
    .skills { display: flex; flex-wrap: wrap; gap: 0.6rem; }
    .skill {
      padding: 0.4rem 1rem;
      background: linear-gradient(135deg, #667eea20, #764ba220);
      border: 1px solid #667eea40;
      border-radius: 20px; font-size: 0.875rem;
      color: #5a4fcf; font-weight: 500;
    }
    .projects-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 1.25rem; }
    .project {
      background: white;
      border-radius: 12px; padding: 1.5rem;
      box-shadow: 0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.06);
      border: 1px solid #e2e8f0;
      transition: transform 0.2s, box-shadow 0.2s;
    }
    .project:hover { transform: translateY(-2px); box-shadow: 0 4px 12px rgba(102,126,234,0.15); }
    .project-title { font-size: 1.05rem; font-weight: 700; color: #1e293b; }
    .project-desc { margin-top: 0.5rem; font-size: 0.875rem; color: #64748b; }
    .project-stack { display: flex; flex-wrap: wrap; gap: 0.4rem; margin-top: 0.75rem; }
    .project-stack span {
      font-size: 0.75rem; background: #f1f5f9;
      color: #5a4fcf; padding: 0.2rem 0.6rem; border-radius: 4px; font-weight: 500;
    }
    .project-links { display: flex; gap: 1rem; margin-top: 1rem; }
    .project-links a {
      font-size: 0.85rem; color: #667eea; text-decoration: none; font-weight: 500;
    }
    .project-links a:hover { color: #764ba2; }
    .social { display: flex; flex-wrap: wrap; gap: 1rem; }
    .social a {
      padding: 0.5rem 1.25rem;
      background: linear-gradient(135deg, #667eea, #764ba2);
      color: white; text-decoration: none;
      border-radius: 8px; font-size: 0.875rem; font-weight: 500;
    }
    .social a:hover { opacity: 0.9; }
    {{CUSTOM_CSS}}
  </style>
</head>
<body>
  <div class="hero">
    <div class="avatar-placeholder">{{INITIAL}}</div>
    <h1>{{NAME}}</h1>
    <div class="role">{{TITLE}}</div>
    <p class="bio">{{BIO}}</p>
  </div>
  <div class="container">
    <section>
      <h2>Skills</h2>
      <div class="skills">{{SKILLS}}</div>
    </section>
    <section>
      <h2>Projects</h2>
      <div class="projects-grid">{{PROJECTS}}</div>
    </section>
    <section>
      <h2>Connect</h2>
      <div class="social">{{SOCIAL}}</div>
    </section>
  </div>
</body>
</html>`;
