/**
 * templates/minimal.ts
 * ─────────────────────────────────────────────────────────────
 * Minimal portfolio theme — clean, white, typography-focused.
 * Simple and professional. Works great for any developer.
 *
 * Placeholders injected by engine.ts:
 * {{NAME}}, {{TITLE}}, {{BIO}}, {{SKILLS}},
 * {{PROJECTS}}, {{SOCIAL}}, {{CUSTOM_CSS}}
 */

export const minimalTemplate = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{{NAME}} — Portfolio</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: "Segoe UI", system-ui, sans-serif;
      background: #ffffff;
      color: #1a1a2e;
      line-height: 1.7;
      padding: 0 1rem;
    }
    .container { max-width: 720px; margin: 0 auto; padding: 4rem 0; }
    .header { margin-bottom: 3rem; border-bottom: 2px solid #f0f0f0; padding-bottom: 2rem; }
    .header h1 { font-size: 2.5rem; font-weight: 700; letter-spacing: -0.02em; color: #0f0f0f; }
    .header .role { font-size: 1.1rem; color: #555; margin-top: 0.25rem; }
    .header .bio { margin-top: 1rem; font-size: 1rem; color: #444; max-width: 600px; }
    section { margin-bottom: 3rem; }
    section h2 {
      font-size: 0.75rem; font-weight: 700; letter-spacing: 0.15em;
      text-transform: uppercase; color: #999; margin-bottom: 1.25rem;
    }
    .skills { display: flex; flex-wrap: wrap; gap: 0.5rem; }
    .skill {
      padding: 0.3rem 0.8rem; border: 1px solid #e0e0e0;
      border-radius: 4px; font-size: 0.875rem; color: #333; background: #fafafa;
    }
    .project { margin-bottom: 2rem; padding-bottom: 2rem; border-bottom: 1px solid #f0f0f0; }
    .project:last-child { border-bottom: none; }
    .project-title { font-size: 1.1rem; font-weight: 600; color: #0f0f0f; }
    .project-desc { margin-top: 0.4rem; font-size: 0.95rem; color: #555; }
    .project-stack { display: flex; flex-wrap: wrap; gap: 0.4rem; margin-top: 0.75rem; }
    .project-stack span { font-size: 0.75rem; background: #f0f0f0; color: #555; padding: 0.2rem 0.6rem; border-radius: 3px; }
    .project-links { display: flex; gap: 1rem; margin-top: 0.75rem; }
    .project-links a { font-size: 0.875rem; color: #0066cc; text-decoration: none; }
    .project-links a:hover { text-decoration: underline; }
    .social { display: flex; flex-wrap: wrap; gap: 1.5rem; }
    .social a { font-size: 0.9rem; color: #0066cc; text-decoration: none; }
    .social a:hover { text-decoration: underline; }
    {{CUSTOM_CSS}}
  </style>
</head>
<body>
  <div class="container">
    <header class="header">
      <h1>{{NAME}}</h1>
      <div class="role">{{TITLE}}</div>
      <p class="bio">{{BIO}}</p>
    </header>
    <section>
      <h2>Skills</h2>
      <div class="skills">{{SKILLS}}</div>
    </section>
    <section>
      <h2>Projects</h2>
      {{PROJECTS}}
    </section>
    <section>
      <h2>Connect</h2>
      <div class="social">{{SOCIAL}}</div>
    </section>
  </div>
</body>
</html>`;
