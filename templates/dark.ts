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
    .container { max-width: 760px; margin: 0 auto; padding: 4rem 0; }
    .header { margin-bottom: 3rem; }
    .prompt { color: #58a6ff; font-size: 0.85rem; margin-bottom: 0.5rem; }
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
    .skills { display: flex; flex-wrap: wrap; gap: 0.5rem; }
    .skill {
      padding: 0.3rem 0.8rem; border: 1px solid #30363d;
      border-radius: 6px; font-size: 0.8rem; color: #3fb950;
      background: #161b22;
    }
    .project {
      background: #161b22; border: 1px solid #30363d;
      border-radius: 8px; padding: 1.25rem; margin-bottom: 1rem;
    }
    .project-title { font-size: 1rem; font-weight: 700; color: #ffffff; }
    .project-desc { margin-top: 0.5rem; font-size: 0.875rem; color: #8b949e; }
    .project-stack { display: flex; flex-wrap: wrap; gap: 0.4rem; margin-top: 0.75rem; }
    .project-stack span {
      font-size: 0.75rem; background: #0d1117; color: #58a6ff;
      padding: 0.2rem 0.6rem; border-radius: 3px; border: 1px solid #30363d;
    }
    .project-links { display: flex; gap: 1rem; margin-top: 0.75rem; }
    .project-links a { font-size: 0.85rem; color: #58a6ff; text-decoration: none; }
    .project-links a:hover { color: #79c0ff; }
    .social { display: flex; flex-wrap: wrap; gap: 1.5rem; }
    .social a { font-size: 0.9rem; color: #3fb950; text-decoration: none; }
    .social a:hover { color: #56d364; }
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
