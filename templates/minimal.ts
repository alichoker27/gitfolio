/**
 * templates/minimal.ts
 * ─────────────────────────────────────────────────────────────
 * Minimal portfolio theme — clean, white, typography-focused.
 * Refined and professional with subtle enhancements.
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
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Lora:ital,wght@0,400;0,600;1,400&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --ink:       #0d0d0d;
      --ink-mid:   #444;
      --ink-light: #888;
      --rule:      #ebebeb;
      --surface:   #fafafa;
      --blue:      #0055cc;
      --blue-dark: #003d99;
      --blue-tint: rgba(0,85,204,0.06);
    }

    html { scroll-behavior: smooth; }

    body {
      font-family: "Inter", system-ui, sans-serif;
      background: #ffffff;
      color: var(--ink);
      line-height: 1.7;
      padding: 0 1.25rem;
      -webkit-font-smoothing: antialiased;
    }

    /* ── Layout ── */
    .container {
      max-width: 700px; margin: 0 auto;
      padding: 5rem 0 6rem;
    }

    /* ── Header ── */
    .header {
      margin-bottom: 3.5rem;
      padding-bottom: 2.5rem;
      border-bottom: 1px solid var(--rule);
      animation: fadeUp 0.7s ease-out both;
    }

    .header__name {
      font-size: clamp(2rem, 5vw, 2.75rem);
      font-weight: 700; letter-spacing: -0.03em;
      color: var(--ink); line-height: 1.1;
      margin-bottom: 0.5rem;
    }

    /* Blue dot accent after name */
    .header__name::after {
      content: ".";
      color: var(--blue);
    }

    .header__role {
      font-size: 1rem; color: var(--ink-light);
      font-weight: 400; margin-bottom: 1.25rem;
      letter-spacing: 0.01em;
    }

    .header__bio {
      font-family: "Lora", Georgia, serif;
      font-size: 1rem; color: var(--ink-mid);
      max-width: 580px; line-height: 1.85;
      font-style: italic;
    }

    /* ── Section labels ── */
    .section-label {
      font-size: 0.65rem; font-weight: 600;
      letter-spacing: 0.2em; text-transform: uppercase;
      color: var(--ink-light); margin-bottom: 1.5rem;
      display: flex; align-items: center; gap: 1rem;
    }
    .section-label::after {
      content: ""; flex: 1; height: 1px;
      background: var(--rule);
    }

    section { margin-bottom: 3.5rem; }

    /* ── Skills ── */
    .skills { display: flex; flex-wrap: wrap; gap: 0.5rem; }
    .skill {
      padding: 0.35rem 0.9rem;
      border: 1px solid var(--rule);
      border-radius: 4px;
      font-size: 0.8rem; color: var(--ink-mid);
      background: var(--surface);
      font-family: "JetBrains Mono", monospace;
      letter-spacing: 0.02em;
      transition: all 0.2s ease;
      cursor: default;
    }
    .skill:hover {
      border-color: var(--blue);
      color: var(--blue);
      background: var(--blue-tint);
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0,85,204,0.08);
    }

    /* ── Projects ── */
    .project {
      margin-bottom: 1.25rem; padding: 1.75rem;
      border: 1px solid var(--rule); border-radius: 8px;
      background: #fff;
      transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
      position: relative;
    }
    /* Blue left accent on hover */
    .project::before {
      content: ""; position: absolute;
      left: 0; top: 20%; bottom: 20%;
      width: 2px; border-radius: 2px;
      background: var(--blue);
      opacity: 0; transform: scaleY(0.4);
      transition: all 0.3s ease;
    }
    .project:hover {
      transform: translateY(-3px);
      box-shadow: 0 8px 28px -8px rgba(0,0,0,0.1);
      border-color: #ddd;
    }
    .project:hover::before {
      opacity: 1; transform: scaleY(1);
    }

    .project-title {
      font-size: 1.05rem; font-weight: 600;
      color: var(--ink); letter-spacing: -0.01em;
      margin-bottom: 0.4rem;
    }
    .project-desc {
      font-size: 0.9rem; color: var(--ink-mid);
      line-height: 1.75; margin-bottom: 1rem;
    }
    .project-stack { display: flex; flex-wrap: wrap; gap: 0.4rem; margin-bottom: 1rem; }
    .project-stack span {
      font-family: "JetBrains Mono", monospace;
      font-size: 0.7rem; background: var(--surface);
      color: var(--ink-light); padding: 0.2rem 0.6rem;
      border-radius: 3px; border: 1px solid var(--rule);
      letter-spacing: 0.02em;
    }
    .project-links { display: flex; gap: 1.5rem; }
    .project-links a {
      font-size: 0.82rem; color: var(--blue);
      text-decoration: none; font-weight: 500;
      display: flex; align-items: center; gap: 0.3rem;
      transition: all 0.2s ease;
    }
    .project-links a::after { content: "↗"; font-size: 0.7rem; opacity: 0.6; }
    .project-links a:hover { color: var(--blue-dark); transform: translateX(2px); }

    /* ── Social ── */
    .social { display: flex; flex-wrap: wrap; gap: 0.75rem; }
    .social a {
      font-size: 0.82rem; color: var(--ink-mid);
      text-decoration: none; font-weight: 500;
      padding: 0.4rem 1rem;
      border: 1px solid var(--rule); border-radius: 4px;
      background: var(--surface);
      transition: all 0.2s ease;
    }
    .social a:hover {
      color: var(--blue); border-color: var(--blue);
      background: var(--blue-tint);
      transform: translateY(-2px);
    }

    /* ── Scroll reveal ── */
    .fade-in {
      animation: fadeUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) both;
    }
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(14px); }
      to   { opacity: 1; transform: translateY(0); }
    }

    /* ── Responsive ── */
    @media (max-width: 600px) {
      .container { padding: 3.5rem 0 4rem; }
      .project { padding: 1.25rem; }
    }

    {{CUSTOM_CSS}}
  </style>
</head>
<body>
  <div class="container">

    <header class="header">
      <h1 class="header__name">{{NAME}}</h1>
      <div class="header__role">{{TITLE}}</div>
      <p class="header__bio">{{BIO}}</p>
    </header>

    <section>
      <div class="section-label">Skills</div>
      <div class="skills">{{SKILLS}}</div>
    </section>

    <section>
      <div class="section-label">Projects</div>
      {{PROJECTS}}
    </section>

    <section>
      <div class="section-label">Connect</div>
      <div class="social">{{SOCIAL}}</div>
    </section>

  </div>

  <script>
    // Staggered scroll reveal
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          entry.target.style.animationDelay = (i * 0.08) + 's';
          entry.target.classList.add('fade-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.project, .skill, .social a').forEach(el => {
      el.style.opacity = '0';
      io.observe(el);
    });
  </script>
</body>
</html>`;
