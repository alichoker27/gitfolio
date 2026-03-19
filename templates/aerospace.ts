/**
 * templates/aerospace.ts
 * ─────────────────────────────────────────────────────────────
 * Cinematic Aerospace template — sweeping space gradients, HUD UX.
 */

export const aerospaceTemplate = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{{NAME}} — Portfolio</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: "Inter", "Helvetica Neue", sans-serif;
      background: radial-gradient(ellipse at bottom, #0d1321 0%, #000000 100%);
      color: #e2e8f0;
      line-height: 1.6;
      min-height: 100vh;
      overflow-x: hidden;
      position: relative;
    }
    /* Stars background effect */
    body::before {
      content: ""; position: absolute; top: 0; left: 0; right: 0; bottom: 0;
      background-image: 
        radial-gradient(1px 1px at 20px 30px, rgba(255,255,255,0.8), rgba(0,0,0,0)),
        radial-gradient(1px 1px at 40px 70px, rgba(255,255,255,0.8), rgba(0,0,0,0)),
        radial-gradient(1px 1px at 90px 40px, rgba(255,255,255,0.8), rgba(0,0,0,0));
      background-repeat: repeat;
      background-size: 200px 200px;
      opacity: 0.3; pointer-events: none;
      animation: stardrift 100s linear infinite;
    }
    @keyframes stardrift { from { transform: translateY(0); } to { transform: translateY(-200px); } }
    @keyframes fadeUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
    
    .container { max-width: 900px; margin: 0 auto; padding: 5rem 1.5rem; position: relative; z-index: 1; animation: fadeUp 1s ease-out forwards; }
    
    .header { text-align: center; margin-bottom: 5rem; }
    .header h1 { 
      font-size: 4rem; font-weight: 300; letter-spacing: 0.2em; text-transform: uppercase;
      background: linear-gradient(to right, #fff, #94a3b8);
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
      margin-bottom: 0.5rem;
    }
    .header .role { font-size: 1rem; color: #818cf8; letter-spacing: 0.3em; text-transform: uppercase; font-weight: 600; margin-bottom: 2rem; }
    .header .bio { font-size: 1.1rem; color: #94a3b8; max-width: 600px; margin: 0 auto; font-weight: 300; line-height: 1.8; }
    
    .section-title {
      font-size: 0.85rem; color: #6366f1; letter-spacing: 0.4em; text-transform: uppercase; font-weight: 600;
      margin-bottom: 2rem; display: flex; align-items: center; gap: 1rem;
    }
    .section-title::after { content: ""; flex: 1; height: 1px; background: linear-gradient(to right, rgba(99,102,241,0.3), transparent); }
    
    .skills { display: flex; flex-wrap: wrap; gap: 1rem; margin-bottom: 5rem; justify-content: center;}
    .skill {
      padding: 0.5rem 1.5rem; border-radius: 30px; border: 1px solid rgba(255,255,255,0.1);
      background: rgba(255,255,255,0.03); backdrop-filter: blur(10px);
      font-size: 0.85rem; letter-spacing: 0.1em; color: #e2e8f0;
      transition: all 0.3s ease;
    }
    .skill:hover { background: rgba(255,255,255,0.1); border-color: rgba(129,140,248,0.5); transform: translateY(-2px); box-shadow: 0 10px 20px rgba(0,0,0,0.5); }
    
    .projects { display: flex; flex-direction: column; gap: 3rem; margin-bottom: 5rem; }
    .project {
      background: rgba(15, 23, 42, 0.4); backdrop-filter: blur(16px);
      border: 1px solid rgba(255,255,255,0.05); border-radius: 12px;
      padding: 2.5rem; transition: all 0.4s ease;
    }
    .project:hover { background: rgba(30, 41, 59, 0.6); border-color: rgba(99,102,241,0.3); transform: translateY(-5px); box-shadow: 0 20px 40px rgba(0,0,0,0.4); }
    .project-title { font-size: 1.5rem; font-weight: 400; letter-spacing: 0.05em; color: #fff; margin-bottom: 1rem; }
    .project-desc { font-size: 1rem; color: #94a3b8; font-weight: 300; margin-bottom: 1.5rem; line-height: 1.7; }
    .project-stack { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 2rem; }
    .project-stack span {
      font-size: 0.75rem; letter-spacing: 0.1em; color: #818cf8; background: rgba(99,102,241,0.1);
      padding: 0.3rem 0.8rem; border-radius: 4px; text-transform: uppercase;
    }
    .project-links { display: flex; gap: 2rem; }
    .project-links a { color: #fff; text-decoration: none; font-size: 0.85rem; letter-spacing: 0.1em; text-transform: uppercase; border-bottom: 1px solid rgba(255,255,255,0.2); padding-bottom: 0.2rem; transition: all 0.3s; }
    .project-links a:hover { color: #818cf8; border-color: #818cf8; }
    
    .social { display: flex; justify-content: center; gap: 3rem; flex-wrap: wrap; }
    .social a {
      color: #94a3b8; text-decoration: none; font-size: 0.9rem; letter-spacing: 0.2em; text-transform: uppercase;
      transition: all 0.3s ease; position: relative; padding: 0.5rem 0;
    }
    .social a::after {
      content: ""; position: absolute; bottom: 0; left: 50%; transform: translateX(-50%); width: 0; height: 2px; background: #818cf8; transition: width 0.3s ease;
    }
    .social a:hover { color: #fff; }
    .social a:hover::after { width: 100%; }
    
    @media (max-width: 600px) {
      .header h1 { font-size: 2.5rem; }
      .project { padding: 1.5rem; }
    }
    {{CUSTOM_CSS}}
  </style>
</head>
<body>
  <div class="container">
    <header class="header">
      <h1>{{NAME}}</h1>
      <div class="role">{{TITLE}}</div>
      <div class="bio">{{BIO}}</div>
    </header>
    
    <div class="section-title">SYSTEM CAPABILITIES</div>
    <div class="skills">{{SKILLS}}</div>
    
    <div class="section-title">ACTIVE DIRECTIVES</div>
    <div class="projects">{{PROJECTS}}</div>
    
    <div class="section-title" style="justify-content: center; text-align: center;">COMMUNICATIONS LINK</div>
    <div class="social">{{SOCIAL}}</div>
  </div>
</body>
</html>`;
