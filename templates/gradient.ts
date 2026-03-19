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
    @keyframes gradientBg { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
    @keyframes float { 0% { transform: translateY(0px); } 50% { transform: translateY(-10px); } 100% { transform: translateY(0px); } }
    .hero {
      background: linear-gradient(-45deg, #667eea, #764ba2, #f093fb, #f5576c);
      background-size: 400% 400%;
      animation: gradientBg 15s ease infinite;
      padding: 6rem 1rem;
      text-align: center;
      color: white;
      position: relative; overflow: hidden;
    }
    .hero::before {
      content: ""; position: absolute; top: -50%; left: -50%; width: 200%; height: 200%;
      background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 60%);
      animation: float 10s infinite ease-in-out;
    }
    .avatar-placeholder {
      width: 90px; height: 90px; border-radius: 50%;
      background: rgba(255,255,255,0.2); backdrop-filter: blur(10px);
      margin: 0 auto 1.5rem;
      display: flex; align-items: center; justify-content: center;
      font-size: 2.2rem; font-weight: 700; color: white;
      border: 3px solid rgba(255,255,255,0.6);
      box-shadow: 0 0 30px rgba(255,255,255,0.3);
      animation: float 6s infinite ease-in-out;
    }
    .hero h1 { font-size: 2.75rem; font-weight: 800; letter-spacing: -0.03em; position: relative; z-index: 10; }
    .hero .role {
      font-size: 1.1rem; opacity: 0.95; margin-top: 0.5rem;
      background: rgba(255,255,255,0.2); display: inline-block;
      padding: 0.4rem 1.25rem; border-radius: 20px; font-weight: 500;
      backdrop-filter: blur(5px); border: 1px solid rgba(255,255,255,0.3);
      position: relative; z-index: 10;
    }
    .hero .bio { max-width: 600px; margin: 1.25rem auto 0; opacity: 0.95; font-size: 1.05rem; position: relative; z-index: 10; }
    .container { max-width: 800px; margin: 0 auto; padding: 3rem 1rem; }
    section { margin-bottom: 3.5rem; }
    section h2 {
      font-size: 1.5rem; font-weight: 800; color: #1e293b;
      margin-bottom: 1.5rem; position: relative; padding-left: 1.25rem;
    }
    section h2::before {
      content: ""; position: absolute; left: 0; top: 50%;
      transform: translateY(-50%); width: 5px; height: 1.5rem;
      background: linear-gradient(to bottom, #667eea, #764ba2);
      border-radius: 3px;
    }
    .skills { display: flex; flex-wrap: wrap; gap: 0.75rem; }
    .skill {
      padding: 0.4rem 1.25rem; background: linear-gradient(135deg, rgba(102,126,234,0.1), rgba(118,75,162,0.1));
      border: 1px solid rgba(102,126,234,0.2); border-radius: 20px; font-size: 0.875rem;
      color: #5a4fcf; font-weight: 600; transition: all 0.3s ease; cursor: default;
    }
    .skill:hover { transform: translateY(-3px) scale(1.05); background: linear-gradient(135deg, rgba(102,126,234,0.2), rgba(118,75,162,0.2)); box-shadow: 0 5px 15px rgba(102,126,234,0.15); border-color: rgba(102,126,234,0.4); }
    .projects-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 1.5rem; }
    .project {
      background: rgba(255,255,255,0.8); backdrop-filter: blur(12px); border-radius: 16px; padding: 1.75rem;
      box-shadow: 0 4px 20px rgba(0,0,0,0.04); border: 1px solid rgba(255,255,255,0.8);
      transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    }
    .project:hover { transform: translateY(-6px); box-shadow: 0 15px 35px rgba(102,126,234,0.15); border-color: #667eea80; }
    .project-title { font-size: 1.1rem; font-weight: 800; color: #1e293b; }
    .project-desc { margin-top: 0.5rem; font-size: 0.9rem; color: #64748b; line-height: 1.6; }
    .project-stack { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 1rem; }
    .project-stack span {
      font-size: 0.75rem; background: #f1f5f9; color: #5a4fcf; padding: 0.25rem 0.75rem; border-radius: 6px; font-weight: 600;
    }
    .project-links { display: flex; gap: 1.25rem; margin-top: 1.25rem; }
    .project-links a { font-size: 0.875rem; color: #667eea; text-decoration: none; font-weight: 600; transition: color 0.2s ease; }
    .project-links a:hover { color: #764ba2; }
    .social { display: flex; flex-wrap: wrap; gap: 1rem; }
    .social a {
      padding: 0.6rem 1.5rem; background: linear-gradient(135deg, #667eea, #764ba2);
      color: white; text-decoration: none; border-radius: 8px; font-size: 0.875rem; font-weight: 600;
      transition: all 0.3s ease; position: relative; overflow: hidden; box-shadow: 0 4px 12px rgba(102,126,234,0.3);
    }
    .social a::before { content: ""; position: absolute; top: 0; left: -100%; width: 100%; height: 100%; background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent); transition: left 0.5s ease; }
    .social a:hover::before { left: 100%; }
    .social a:hover { transform: translateY(-3px); box-shadow: 0 8px 20px rgba(102,126,234,0.4); }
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
