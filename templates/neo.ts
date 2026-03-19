/**
 * templates/neo.ts
 * ─────────────────────────────────────────────────────────────
 * Neo Technological template — cyberpunk aesthetic, grid, neon.
 */

export const neoTemplate = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{{NAME}} — Portfolio</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: "JetBrains Mono", "Fira Code", monospace;
      background-color: #050a0f;
      background-image: 
        linear-gradient(rgba(0, 255, 204, 0.05) 1px, transparent 1px),
        linear-gradient(90deg, rgba(0, 255, 204, 0.05) 1px, transparent 1px);
      background-size: 30px 30px;
      color: #b2c9d6;
      line-height: 1.7;
    }
    @keyframes glitch {
      0% { transform: translate(0) }
      20% { transform: translate(-2px, 2px) }
      40% { transform: translate(-2px, -2px) }
      60% { transform: translate(2px, 2px) }
      80% { transform: translate(2px, -2px) }
      100% { transform: translate(0) }
    }
    @keyframes pulseNeon {
      0% { box-shadow: 0 0 5px rgba(0,255,204,0.2), inset 0 0 5px rgba(0,255,204,0.1); }
      50% { box-shadow: 0 0 15px rgba(0,255,204,0.6), inset 0 0 10px rgba(0,255,204,0.2); }
      100% { box-shadow: 0 0 5px rgba(0,255,204,0.2), inset 0 0 5px rgba(0,255,204,0.1); }
    }
    .container { max-width: 800px; margin: 0 auto; padding: 4rem 1rem; }
    .header { margin-bottom: 4rem; text-align: center; position: relative; }
    .header::before {
      content: ""; position: absolute; top: -20px; left: 50%; transform: translateX(-50%);
      width: 100px; height: 3px; background: #00ffcc; box-shadow: 0 0 10px #00ffcc;
    }
    .header h1 { 
      font-size: 3rem; font-weight: 800; color: #fff; letter-spacing: 0.05em; 
      text-transform: uppercase; text-shadow: 0 0 10px rgba(0, 255, 204, 0.5);
    }
    .header .role {
      font-size: 1.1rem; color: #ff007f; margin-top: 0.5rem; letter-spacing: 0.1em;
      text-shadow: 0 0 8px rgba(255, 0, 127, 0.6);
    }
    .header .bio { margin: 1.5rem auto 0; font-size: 1rem; color: #b2c9d6; max-width: 650px; background: rgba(0,40,40,0.4); padding: 1rem; border-left: 3px solid #00ffcc; }
    section { margin-bottom: 4rem; }
    section h2 {
      font-size: 1.2rem; font-weight: 700; color: #fff; margin-bottom: 1.5rem;
      border-bottom: 1px solid rgba(0,255,204,0.3); padding-bottom: 0.5rem;
      text-transform: uppercase; letter-spacing: 0.15em; display: inline-block;
    }
    .skills { display: flex; flex-wrap: wrap; gap: 0.75rem; }
    .skill {
      padding: 0.4rem 1rem; border: 1px solid rgba(0, 255, 204, 0.4);
      font-size: 0.85rem; color: #00ffcc; background: rgba(0, 20, 20, 0.6);
      text-transform: uppercase; transition: all 0.2s; cursor: crosshair;
    }
    .skill:hover {
      background: #00ffcc; color: #050a0f; box-shadow: 0 0 15px #00ffcc;
      transform: scale(1.05);
    }
    .projects-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 1.5rem; }
    .project {
      background: rgba(10, 15, 25, 0.8); border: 1px solid rgba(0, 255, 204, 0.2);
      padding: 1.5rem; position: relative; transition: all 0.3s;
    }
    .project::before {
      content: ""; position: absolute; top: 0; left: 0; width: 6px; height: 6px; background: #ff007f; transition: all 0.3s;
    }
    .project::after {
      content: ""; position: absolute; bottom: 0; right: 0; width: 6px; height: 6px; background: #00ffcc; transition: all 0.3s;
    }
    .project:hover { animation: pulseNeon 2s infinite; border-color: rgba(0, 255, 204, 0.8); transform: translateY(-5px); }
    .project:hover::before { width: 100%; height: 2px; }
    .project:hover::after { width: 100%; height: 2px; }
    .project-title { font-size: 1.2rem; font-weight: 700; color: #fff; margin-bottom: 0.5rem; }
    .project-desc { font-size: 0.9rem; color: #8fa6ba; margin-bottom: 1rem; }
    .project-stack { display: flex; flex-wrap: wrap; gap: 0.4rem; margin-bottom: 1.25rem; }
    .project-stack span {
      font-size: 0.7rem; background: rgba(0, 0, 0, 0.5); color: #ff007f;
      padding: 0.2rem 0.5rem; border: 1px solid rgba(255, 0, 127, 0.3); text-transform: uppercase;
    }
    .project-links { display: flex; gap: 1.25rem; }
    .project-links a { color: #00ffcc; text-decoration: none; font-size: 0.85rem; font-weight: 600; transition: text-shadow 0.2s; }
    .project-links a:hover { text-shadow: 0 0 8px #00ffcc; animation: glitch 0.2s infinite; }
    .social { display: flex; flex-wrap: wrap; gap: 1.5rem; justify-content: center; margin-top: 2rem; }
    .social a {
      color: #fff; text-decoration: none; font-size: 0.9rem; font-weight: 600; text-transform: uppercase;
      padding: 0.5rem 1rem; border: 1px solid rgba(255,255,255,0.2); transition: all 0.3s;
    }
    .social a:hover {
      border-color: #ff007f; color: #ff007f; background: rgba(255, 0, 127, 0.1);
      box-shadow: 0 0 15px rgba(255, 0, 127, 0.4);
    }
    {{CUSTOM_CSS}}
  </style>
</head>
<body>
  <div class="container">
    <header class="header">
      <h1>{{NAME}}</h1>
      <div class="role">&lt; {{TITLE}} /&gt;</div>
      <div class="bio">{{BIO}}</div>
    </header>
    <section>
      <h2>[ Systems // Skills ]</h2>
      <div class="skills">{{SKILLS}}</div>
    </section>
    <section>
      <h2>[ Nodes // Projects ]</h2>
      <div class="projects-grid">{{PROJECTS}}</div>
    </section>
    <section style="text-align: center;">
      <h2 style="border: none; margin-bottom: 0;">[ Uplink // Connect ]</h2>
      <div class="social">{{SOCIAL}}</div>
    </section>
  </div>
</body>
</html>`;
