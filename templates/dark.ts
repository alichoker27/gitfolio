/**
 * templates/dark.ts
 * ─────────────────────────────────────────────────────────────
 * Dark mode developer theme — deep GitHub-dark, terminal prompt,
 * neon glows, scanline texture, and refined hacker aesthetic.
 */

export const darkTemplate = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{{NAME}} — Portfolio</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet" />
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --bg:         #0d1117;
      --surface:    #161b22;
      --surface-2:  #1c2128;
      --border:     #30363d;
      --border-2:   #21262d;
      --blue:       #58a6ff;
      --blue-dim:   rgba(88,166,255,0.12);
      --blue-glow:  0 0 8px rgba(88,166,255,0.4), 0 0 24px rgba(88,166,255,0.15);
      --green:      #3fb950;
      --green-dim:  rgba(63,185,80,0.1);
      --green-glow: 0 0 8px rgba(63,185,80,0.4), 0 0 24px rgba(63,185,80,0.15);
      --text:       #c9d1d9;
      --text-dim:   #8b949e;
      --white:      #f0f6fc;
    }

    html { scroll-behavior: smooth; }

    body {
      font-family: "JetBrains Mono", "Fira Code", monospace;
      background: var(--bg);
      color: var(--text);
      line-height: 1.7;
      padding: 0 1.25rem;
      -webkit-font-smoothing: antialiased;
    }

    /* Subtle scanline texture */
    body::before {
      content: ""; position: fixed; inset: 0; z-index: 0; pointer-events: none;
      background: repeating-linear-gradient(
        to bottom,
        transparent 0px, transparent 3px,
        rgba(0,0,0,0.06) 3px, rgba(0,0,0,0.06) 4px
      );
    }

    /* ── Layout ── */
    .container {
      max-width: 760px; margin: 0 auto;
      padding: 5rem 0 6rem;
      position: relative; z-index: 1;
      animation: slideUp 0.7s cubic-bezier(0.16,1,0.3,1) both;
    }
    @keyframes slideUp {
      from { opacity: 0; transform: translateY(24px); }
      to   { opacity: 1; transform: translateY(0); }
    }

    /* ── Header ── */
    .header { margin-bottom: 3rem; }

    /* Terminal window chrome */
    .terminal-bar {
      background: var(--surface-2);
      border: 1px solid var(--border);
      border-bottom: none;
      border-radius: 8px 8px 0 0;
      padding: 0.6rem 1rem;
      display: flex; align-items: center; gap: 0.5rem;
    }
    .terminal-bar__dot {
      width: 10px; height: 10px; border-radius: 50%;
    }
    .terminal-bar__dot:nth-child(1) { background: #ff5f57; }
    .terminal-bar__dot:nth-child(2) { background: #febc2e; }
    .terminal-bar__dot:nth-child(3) { background: #28c840; }
    .terminal-bar__title {
      font-size: 0.65rem; color: var(--text-dim);
      letter-spacing: 0.1em; margin-left: auto; margin-right: auto;
    }

    .terminal-body {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 0 0 8px 8px;
      padding: 1.75rem 2rem 2rem;
      margin-bottom: 3rem;
    }

    .prompt-line {
      font-size: 0.82rem; color: var(--green);
      margin-bottom: 0.35rem;
      display: flex; align-items: center; gap: 0.5rem;
    }
    .prompt-line .path  { color: var(--blue); }
    .prompt-line .cmd   { color: var(--text); }
    .prompt-line .cursor {
      display: inline-block; width: 7px; height: 1rem;
      background: var(--blue); margin-left: 2px;
      animation: blink 1.1s step-end infinite;
      vertical-align: middle;
    }
    @keyframes blink { 0%,100% { opacity:1; } 50% { opacity:0; } }

    .header h1 {
      font-family: "Inter", sans-serif;
      font-size: clamp(2rem, 5vw, 2.8rem);
      font-weight: 700; color: var(--white);
      letter-spacing: -0.03em; line-height: 1.1;
      margin: 1rem 0 0.4rem;
    }

    .header__role {
      font-size: 0.85rem; color: var(--blue);
      letter-spacing: 0.03em; margin-bottom: 1.25rem;
      text-shadow: var(--blue-glow);
    }
    .header__role::before { content: "// "; color: var(--green); }

    .header__bio {
      font-size: 0.88rem; color: var(--text-dim);
      max-width: 600px; line-height: 1.85;
      font-weight: 300;
    }

    /* ── Divider ── */
    .divider {
      border: none;
      border-top: 1px solid var(--border-2);
      margin: 0.5rem 0 2.5rem;
      position: relative;
    }
    .divider::before {
      content: attr(data-label);
      position: absolute; top: -0.55rem; left: 0;
      background: var(--bg);
      padding-right: 0.75rem;
      font-size: 0.6rem; letter-spacing: 0.2em;
      color: var(--text-dim); text-transform: uppercase;
    }

    section { margin-bottom: 1rem; }

    .section-title {
      font-size: 0.72rem; font-weight: 600; letter-spacing: 0.12em;
      text-transform: uppercase; color: var(--blue);
      margin-bottom: 1.5rem;
      display: flex; align-items: center; gap: 0.75rem;
    }
    .section-title::before { content: "//"; color: var(--green); font-size: 0.85rem; letter-spacing: 0; }
    .section-title::after  { content: ""; flex: 1; height: 1px; background: var(--border-2); }

    /* ── Skills ── */
    .skills { display: flex; flex-wrap: wrap; gap: 0.6rem; }
    .skill {
      padding: 0.3rem 0.85rem;
      border: 1px solid var(--border);
      border-radius: 4px;
      font-size: 0.75rem; color: var(--green);
      background: var(--surface);
      letter-spacing: 0.04em;
      transition: all 0.25s ease; cursor: default;
    }
    .skill:hover {
      border-color: var(--green);
      background: var(--green-dim);
      box-shadow: var(--green-glow);
      transform: translateY(-2px);
    }

    /* ── Projects ── */
    .project {
      background: var(--surface); border: 1px solid var(--border);
      border-radius: 8px; padding: 1.75rem;
      margin-bottom: 1rem;
      transition: all 0.3s ease;
      position: relative; overflow: hidden;
    }
    /* Blue left bar */
    .project::before {
      content: ""; position: absolute;
      top: 0; left: 0; width: 2px; height: 100%;
      background: linear-gradient(to bottom, var(--blue), transparent);
      transform: scaleY(0); transition: transform 0.35s ease;
      transform-origin: top;
    }
    /* Top shimmer on hover */
    .project::after {
      content: ""; position: absolute;
      top: 0; left: 0; right: 0; height: 1px;
      background: linear-gradient(to right, transparent, rgba(88,166,255,0.4), transparent);
      opacity: 0; transition: opacity 0.35s ease;
    }
    .project:hover {
      transform: translateX(3px);
      border-color: #3d444e;
      box-shadow: 0 8px 32px rgba(0,0,0,0.4), var(--blue-glow);
    }
    .project:hover::before { transform: scaleY(1); }
    .project:hover::after  { opacity: 1; }

    .project__meta {
      display: flex; justify-content: space-between;
      align-items: center; margin-bottom: 0.5rem;
    }
    .project-title {
      font-family: "Inter", sans-serif;
      font-size: 1rem; font-weight: 600; color: var(--white);
    }
    .project__index {
      font-size: 0.6rem; color: rgba(88,166,255,0.3);
      letter-spacing: 0.1em;
    }

    .project-desc {
      font-size: 0.83rem; color: var(--text-dim);
      line-height: 1.8; margin-bottom: 1rem; font-weight: 300;
    }

    .project-stack { display: flex; flex-wrap: wrap; gap: 0.4rem; margin-bottom: 1rem; }
    .project-stack span {
      font-size: 0.68rem; background: var(--bg); color: var(--blue);
      padding: 0.2rem 0.6rem; border-radius: 3px;
      border: 1px solid var(--border); letter-spacing: 0.05em;
    }

    .project-links { display: flex; gap: 1.5rem; }
    .project-links a {
      font-size: 0.78rem; color: var(--blue); text-decoration: none;
      display: flex; align-items: center; gap: 0.3rem;
      transition: all 0.2s ease;
    }
    .project-links a::before { content: "→"; color: var(--green); }
    .project-links a:hover {
      color: #a5d6ff;
      text-shadow: var(--blue-glow);
    }

    /* ── Social ── */
    .social { display: flex; flex-wrap: wrap; gap: 0.75rem; }
    .social a {
      font-size: 0.78rem; color: var(--text-dim);
      text-decoration: none;
      padding: 0.4rem 1rem;
      border: 1px solid var(--border);
      border-radius: 4px;
      background: var(--surface);
      display: flex; align-items: center; gap: 0.4rem;
      transition: all 0.25s ease;
    }
    .social a::before { content: "~"; color: var(--green); }
    .social a:hover {
      color: var(--green); border-color: var(--green);
      background: var(--green-dim);
      box-shadow: var(--green-glow);
      transform: translateY(-2px);
    }

    /* ── Scroll reveal ── */
    .fade-in { animation: fadeUp 0.6s cubic-bezier(0.16,1,0.3,1) both; }
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(14px); }
      to   { opacity: 1; transform: translateY(0); }
    }

    /* ── Responsive ── */
    @media (max-width: 600px) {
      .container { padding: 3.5rem 0 4rem; }
      .terminal-body { padding: 1.25rem; }
      .project { padding: 1.25rem; }
    }

    {{CUSTOM_CSS}}
  </style>
</head>
<body>
  <div class="container">

    <!-- ── Header ── -->
    <header class="header">
      <div class="terminal-bar">
        <div class="terminal-bar__dot"></div>
        <div class="terminal-bar__dot"></div>
        <div class="terminal-bar__dot"></div>
        <div class="terminal-bar__title">portfolio.sh — bash</div>
      </div>
      <div class="terminal-body">
        <div class="prompt-line">
          <span class="path">~/portfolio</span>
          <span style="color:var(--text-dim)">on</span>
          <span class="path">main</span>
          <span class="cmd">$ whoami</span>
          <span class="cursor"></span>
        </div>
        <h1>{{NAME}}</h1>
        <div class="header__role">{{TITLE}}</div>
        <p class="header__bio">{{BIO}}</p>
      </div>
    </header>

    <!-- ── Skills ── -->
    <hr class="divider" data-label="01" />
    <section>
      <div class="section-title">Skills</div>
      <div class="skills">{{SKILLS}}</div>
    </section>

    <!-- ── Projects ── -->
    <hr class="divider" data-label="02" />
    <section>
      <div class="section-title">Projects</div>
      {{PROJECTS}}
    </section>

    <!-- ── Social ── -->
    <hr class="divider" data-label="03" />
    <section>
      <div class="section-title">Connect</div>
      <div class="social">{{SOCIAL}}</div>
    </section>

  </div>

  <script>
    // Inject project index numbers
    document.querySelectorAll('.project').forEach((el, i) => {
      const meta = el.querySelector('.project__meta');
      if (meta) {
        const idx = document.createElement('span');
        idx.className = 'project__index';
        idx.textContent = String(i + 1).padStart(2, '0');
        meta.appendChild(idx);
      }
    });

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
