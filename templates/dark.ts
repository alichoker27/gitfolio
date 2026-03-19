/**
 * templates/dark.ts
 * ─────────────────────────────────────────────────────────────
 * Dark mode developer theme — dark background, neon accents.
 * Popular among developers. Terminal/hacker aesthetic.
 */

export const darkTemplate = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{{NAME}} — Portfolio</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: "JetBrains Mono", "Fira Code", "Courier New", monospace;
      background: #0d1117;
      color: #c9d1d9;
      line-height: 1.7;
      padding: 0 1rem;
    }
    .container { max-width: 760px; margin: 0 auto; padding: 4rem 0; animation: slideUp 0.6s ease-out; }
    @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
    .header { margin-bottom: 3rem; }
    .prompt { color: #58a6ff; font-size: 0.85rem; margin-bottom: 0.5rem; }
    .prompt::after { content: "█"; margin-left: 6px; animation: blink 1s step-end infinite; color: #58a6ff; }
    .header h1 { font-size: 2.5rem; font-weight: 700; color: #ffffff; letter-spacing: -0.02em; }
    .header .role { font-size: 1rem; color: #58a6ff; margin-top: 0.4rem; }
    .header .bio { margin-top: 1rem; font-size: 0.95rem; color: #8b949e; max-width: 620px; }
    .divider { border: none; border-top: 1px solid #21262d; margin: 2rem 0; }
    section { margin-bottom: 3rem; }
    section h2 {
      font-size: 0.8rem; font-weight: 700; letter-spacing: 0.1em;
      text-transform: uppercase; color: #58a6ff; margin-bottom: 1.25rem;
      display: flex; align-items: center; gap: 0.5rem;
    }
    section h2::before { content: "//"; color: #3fb950; }
    .skills { display: flex; flex-wrap: wrap; gap: 0.6rem; }
    .skill {
      padding: 0.35rem 0.9rem; border: 1px solid #30363d;
      border-radius: 6px; font-size: 0.8rem; color: #3fb950;
      background: #161b22; transition: all 0.3s ease;
    }
    .skill:hover {
      border-color: #3fb950; box-shadow: 0 0 12px rgba(63, 185, 80, 0.25);
      transform: translateY(-2px); text-shadow: 0 0 8px rgba(63, 185, 80, 0.4);
    }
    .project {
      background: #161b22; border: 1px solid #30363d;
      border-radius: 8px; padding: 1.5rem; margin-bottom: 1.25rem;
      transition: all 0.3s ease; position: relative; overflow: hidden;
    }
    .project::before {
      content: ""; position: absolute; top: 0; left: 0; width: 3px; height: 100%;
      background: #58a6ff; transform: scaleY(0); transition: transform 0.3s ease; transform-origin: top;
    }
    .project:hover { 
      transform: translateX(4px); border-color: #404854; 
      box-shadow: 0 8px 24px rgba(0,0,0,0.5); 
    }
    .project:hover::before { transform: scaleY(1); }
    .project-title { font-size: 1.05rem; font-weight: 700; color: #ffffff; }
    .project-desc { margin-top: 0.5rem; font-size: 0.875rem; color: #8b949e; }
    .project-stack { display: flex; flex-wrap: wrap; gap: 0.4rem; margin-top: 1rem; }
    .project-stack span {
      font-size: 0.75rem; background: #0d1117; color: #58a6ff;
      padding: 0.2rem 0.6rem; border-radius: 4px; border: 1px solid #30363d;
    }
    .project-links { display: flex; gap: 1.25rem; margin-top: 1rem; }
    .project-links a, .social a { transition: all 0.2s ease; display: inline-block; }
    .project-links a { font-size: 0.85rem; color: #58a6ff; text-decoration: none; }
    .project-links a:hover { color: #a5d6ff; text-shadow: 0 0 8px rgba(88, 166, 255, 0.5); }
    .social { display: flex; flex-wrap: wrap; gap: 1.5rem; }
    .social a { font-size: 0.9rem; color: #3fb950; text-decoration: none; }
    .social a:hover { color: #56d364; text-shadow: 0 0 8px rgba(63, 185, 80, 0.5); transform: translateY(-2px); }
    {{CUSTOM_CSS}}
  </style>
</head>
<body>
  <div class="container">
    <header class="header">
      <div class="prompt">~ $ whoami</div>
      <h1>{{NAME}}</h1>
      <div class="role">// {{TITLE}}</div>
      <p class="bio">{{BIO}}</p>
    </header>
    <hr class="divider" />
    <section>
      <h2>Skills</h2>
      <div class="skills">{{SKILLS}}</div>
    </section>
    <hr class="divider" />
    <section>
      <h2>Projects</h2>
      {{PROJECTS}}
    </section>
    <hr class="divider" />
    <section>
      <h2>Connect</h2>
      <div class="social">{{SOCIAL}}</div>
    </section>
  </div>
</body>
</html>`;
