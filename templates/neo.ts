/**
 * templates/neo.ts
 * ─────────────────────────────────────────────────────────────
 * Neo Technological template — deep cyberpunk, neon grid,
 * glitch effects, scanlines, and terminal-hacker aesthetic.
 */

export const neoTemplate = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{{NAME}} — Portfolio</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=Rajdhani:wght@300;400;500;600;700&family=Syncopate:wght@400;700&display=swap" rel="stylesheet" />
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --void:       #02060c;
      --surface:    #060d16;
      --panel:      #0a1520;
      --cyan:       #00ffe7;
      --pink:       #ff2d78;
      --blue:       #1a8fff;
      --dim:        #4a7a8a;
      --text:       #a8ccd6;
      --bright:     #dff0f5;
      --glow-cyan:  0 0 6px #00ffe7, 0 0 20px rgba(0,255,231,0.4), 0 0 50px rgba(0,255,231,0.15);
      --glow-pink:  0 0 6px #ff2d78, 0 0 20px rgba(255,45,120,0.4), 0 0 50px rgba(255,45,120,0.15);
      --glow-blue:  0 0 6px #1a8fff, 0 0 20px rgba(26,143,255,0.3);
    }

    html { scroll-behavior: smooth; }

    body {
      font-family: "Rajdhani", sans-serif;
      background-color: var(--void);
      color: var(--text);
      line-height: 1.7;
      min-height: 100vh;
      overflow-x: hidden;
      cursor: crosshair;
    }

    /* ── Grid background ── */
    .grid-bg {
      position: fixed; inset: 0; z-index: 0; pointer-events: none;
      background-image:
        linear-gradient(rgba(0,255,231,0.035) 1px, transparent 1px),
        linear-gradient(90deg, rgba(0,255,231,0.035) 1px, transparent 1px);
      background-size: 40px 40px;
      mask-image: radial-gradient(ellipse at center, black 40%, transparent 100%);
    }

    /* Grid perspective tilt at bottom */
    .grid-floor {
      position: fixed; bottom: 0; left: 0; right: 0; height: 45vh;
      z-index: 0; pointer-events: none;
      background-image:
        linear-gradient(rgba(0,255,231,0.06) 1px, transparent 1px),
        linear-gradient(90deg, rgba(0,255,231,0.03) 1px, transparent 1px);
      background-size: 60px 30px;
      transform: perspective(400px) rotateX(55deg);
      transform-origin: bottom center;
      mask-image: linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 100%);
    }

    /* Scanlines */
    body::after {
      content: ""; position: fixed; inset: 0; z-index: 1; pointer-events: none;
      background: repeating-linear-gradient(
        to bottom,
        transparent 0px, transparent 2px,
        rgba(0,0,0,0.1) 2px, rgba(0,0,0,0.1) 3px
      );
    }

    /* Ambient glow blobs */
    .amb-1, .amb-2 {
      position: fixed; border-radius: 50%; z-index: 0; pointer-events: none; filter: blur(80px);
    }
    .amb-1 {
      width: 500px; height: 500px; top: -100px; left: -100px;
      background: radial-gradient(circle, rgba(0,255,231,0.06) 0%, transparent 70%);
      animation: ambFloat 12s ease-in-out infinite alternate;
    }
    .amb-2 {
      width: 600px; height: 600px; bottom: -150px; right: -100px;
      background: radial-gradient(circle, rgba(255,45,120,0.07) 0%, transparent 70%);
      animation: ambFloat 16s ease-in-out infinite alternate-reverse;
    }
    @keyframes ambFloat {
      from { transform: translate(0,0) scale(1);   }
      to   { transform: translate(30px, 20px) scale(1.1); }
    }

    /* ── HUD corners ── */
    .hud-c {
      position: fixed; width: 28px; height: 28px; z-index: 10; pointer-events: none;
    }
    .hud-c.tl { top: 16px; left: 16px; border-top: 1px solid rgba(0,255,231,0.5); border-left: 1px solid rgba(0,255,231,0.5); }
    .hud-c.tr { top: 16px; right: 16px; border-top: 1px solid rgba(0,255,231,0.5); border-right: 1px solid rgba(0,255,231,0.5); }
    .hud-c.bl { bottom: 16px; left: 16px; border-bottom: 1px solid rgba(0,255,231,0.5); border-left: 1px solid rgba(0,255,231,0.5); }
    .hud-c.br { bottom: 16px; right: 16px; border-bottom: 1px solid rgba(0,255,231,0.5); border-right: 1px solid rgba(0,255,231,0.5); }

    .hud-bar {
      position: fixed; top: 16px; left: 50%; transform: translateX(-50%);
      z-index: 10; font-family: "Share Tech Mono", monospace;
      font-size: 0.52rem; letter-spacing: 0.2em; color: rgba(0,255,231,0.35);
      pointer-events: none; white-space: nowrap;
      animation: barBlink 4s ease-in-out infinite;
    }
    @keyframes barBlink { 0%,100% { opacity:0.35; } 50% { opacity:0.7; } }

    /* ── Layout ── */
    .container {
      max-width: 900px; margin: 0 auto;
      padding: 7rem 1.5rem 6rem;
      position: relative; z-index: 2;
    }

    /* ── Header ── */
    .header { margin-bottom: 6rem; text-align: center; position: relative; }

    /* Glitch name */
    .header h1 {
      font-family: "Syncopate", sans-serif;
      font-size: clamp(1.8rem, 5.5vw, 3.8rem);
      font-weight: 700; text-transform: uppercase;
      color: #fff; letter-spacing: 0.12em;
      position: relative; display: inline-block;
      animation: fadeUp 0.7s ease-out 0.1s both;
    }
    .header h1::before,
    .header h1::after {
      content: attr(data-text);
      position: absolute; top: 0; left: 0; right: 0;
      overflow: hidden;
    }
    .header h1::before {
      color: var(--cyan); text-shadow: none;
      clip-path: polygon(0 0, 100% 0, 100% 45%, 0 45%);
      animation: glitchTop 5s steps(1) infinite;
    }
    .header h1::after {
      color: var(--pink); text-shadow: none;
      clip-path: polygon(0 55%, 100% 55%, 100% 100%, 0 100%);
      animation: glitchBot 5s steps(1) infinite 0.3s;
    }
    @keyframes glitchTop {
      0%,90%,100% { transform: translate(0); opacity:0; }
      92% { transform: translate(-3px, -1px); opacity:0.8; }
      94% { transform: translate(3px, 0);    opacity:0.8; }
      96% { transform: translate(-1px, 1px); opacity:0.8; }
      98% { transform: translate(0);         opacity:0; }
    }
    @keyframes glitchBot {
      0%,88%,100% { transform: translate(0); opacity:0; }
      90% { transform: translate(3px, 2px);  opacity:0.7; }
      93% { transform: translate(-3px, 0);   opacity:0.7; }
      96% { transform: translate(2px, -1px); opacity:0.7; }
      99% { transform: translate(0);         opacity:0; }
    }

    .header__role {
      font-family: "Share Tech Mono", monospace;
      font-size: 0.9rem; color: var(--pink);
      letter-spacing: 0.2em; margin-top: 1rem; margin-bottom: 2rem;
      text-shadow: var(--glow-pink);
      animation: fadeUp 0.7s ease-out 0.3s both;
    }

    /* Separator line with glow */
    .header__sep {
      width: 120px; height: 1px; margin: 0 auto 2rem;
      background: linear-gradient(to right, transparent, var(--cyan), transparent);
      box-shadow: 0 0 8px var(--cyan);
      animation: fadeUp 0.7s ease-out 0.4s both;
    }

    .header__bio {
      font-size: 1rem; color: var(--text); max-width: 620px; margin: 0 auto;
      font-weight: 400; line-height: 1.9;
      background: rgba(0,255,231,0.02);
      border: 1px solid rgba(0,255,231,0.1);
      border-left: 3px solid var(--cyan);
      padding: 1.2rem 1.5rem;
      position: relative;
      animation: fadeUp 0.7s ease-out 0.5s both;
    }
    .header__bio::before {
      content: ">_"; font-family: "Share Tech Mono", monospace;
      font-size: 0.75rem; color: var(--cyan); opacity: 0.5;
      position: absolute; top: -0.65rem; left: 1rem;
      background: var(--void); padding: 0 0.4rem;
    }

    /* ── Section titles ── */
    .section-title {
      font-family: "Share Tech Mono", monospace;
      font-size: 0.7rem; color: var(--cyan);
      letter-spacing: 0.35em; text-transform: uppercase;
      margin-bottom: 2rem;
      display: flex; align-items: center; gap: 1rem;
      text-shadow: 0 0 10px rgba(0,255,231,0.5);
    }
    .section-title::before { content: "[ "; color: rgba(0,255,231,0.4); }
    .section-title::after  {
      content: " ]"; color: rgba(0,255,231,0.4);
      /* push line */
      flex: none;
    }
    .section-title .line {
      flex: 1; height: 1px;
      background: linear-gradient(to right, rgba(0,255,231,0.3), transparent);
    }

    /* ── Skills ── */
    .skills { display: flex; flex-wrap: wrap; gap: 0.6rem; margin-bottom: 5rem; }
    .skill {
      font-family: "Share Tech Mono", monospace;
      padding: 0.4rem 1rem;
      border: 1px solid rgba(0,255,231,0.3);
      background: rgba(0,255,231,0.03);
      font-size: 0.72rem; color: var(--cyan);
      text-transform: uppercase; letter-spacing: 0.12em;
      transition: all 0.25s ease;
      position: relative; overflow: hidden; cursor: default;
    }
    .skill::before {
      content: ""; position: absolute;
      inset: 0; background: var(--cyan);
      transform: translateX(-101%); transition: transform 0.25s ease;
      z-index: 0;
    }
    .skill span { position: relative; z-index: 1; transition: color 0.25s ease; }
    .skill:hover::before { transform: translateX(0); }
    .skill:hover span { color: var(--void); }
    .skill:hover { box-shadow: var(--glow-cyan); }

    /* ── Projects grid ── */
    .projects-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
      gap: 1.5rem; margin-bottom: 5rem;
    }
    .project {
      background: rgba(6,13,22,0.85);
      border: 1px solid rgba(0,255,231,0.12);
      padding: 2rem;
      position: relative; overflow: hidden;
      transition: all 0.35s ease;
      backdrop-filter: blur(10px);
    }
    /* Corner dots */
    .project::before, .project::after {
      content: ""; position: absolute;
      width: 5px; height: 5px;
      transition: all 0.35s ease;
    }
    .project::before { top: 0; left: 0; background: var(--pink); }
    .project::after  { bottom: 0; right: 0; background: var(--cyan); }

    /* Hover sweep line */
    .project .sweep {
      position: absolute; top: 0; left: 0; right: 0; height: 2px;
      background: linear-gradient(to right, transparent, var(--cyan), transparent);
      transform: translateX(-100%); transition: transform 0.6s ease;
    }
    .project:hover .sweep { transform: translateX(100%); }
    .project:hover {
      border-color: rgba(0,255,231,0.35);
      box-shadow: 0 0 30px rgba(0,255,231,0.07), 0 20px 40px rgba(0,0,0,0.5);
      transform: translateY(-4px);
    }
    .project:hover::before { width: 100%; height: 1px; }
    .project:hover::after  { width: 100%; height: 1px; }

    .project__id {
      font-family: "Share Tech Mono", monospace;
      font-size: 0.55rem; color: rgba(0,255,231,0.3);
      letter-spacing: 0.2em; margin-bottom: 0.75rem;
    }
    .project-title {
      font-family: "Syncopate", sans-serif;
      font-size: 0.95rem; font-weight: 700; color: #fff;
      letter-spacing: 0.08em; margin-bottom: 0.75rem; text-transform: uppercase;
    }
    .project-desc { font-size: 0.9rem; color: var(--text); margin-bottom: 1.25rem; line-height: 1.8; font-weight: 400; }
    .project-stack { display: flex; flex-wrap: wrap; gap: 0.4rem; margin-bottom: 1.5rem; }
    .project-stack span {
      font-family: "Share Tech Mono", monospace;
      font-size: 0.62rem; color: var(--pink);
      background: rgba(255,45,120,0.07);
      border: 1px solid rgba(255,45,120,0.25);
      padding: 0.2rem 0.6rem; text-transform: uppercase; letter-spacing: 0.1em;
    }
    .project-links { display: flex; gap: 1.5rem; }
    .project-links a {
      font-family: "Share Tech Mono", monospace;
      color: var(--cyan); text-decoration: none;
      font-size: 0.68rem; letter-spacing: 0.15em; text-transform: uppercase;
      transition: all 0.25s ease; position: relative;
      display: flex; align-items: center; gap: 0.4rem;
    }
    .project-links a::before { content: "//"; color: rgba(0,255,231,0.4); }
    .project-links a:hover {
      color: #fff; text-shadow: var(--glow-cyan);
    }
    .project-links a:hover::before { color: var(--cyan); }

    /* ── Social ── */
    .social {
      display: flex; flex-wrap: wrap; gap: 1rem;
      justify-content: center; margin-top: 0.5rem;
    }
    .social a {
      font-family: "Share Tech Mono", monospace;
      color: var(--text); text-decoration: none;
      font-size: 0.7rem; text-transform: uppercase; letter-spacing: 0.2em;
      padding: 0.6rem 1.4rem;
      border: 1px solid rgba(255,255,255,0.12);
      background: rgba(255,255,255,0.02);
      transition: all 0.3s ease; position: relative; overflow: hidden;
    }
    .social a::after {
      content: ""; position: absolute; inset: 0;
      background: linear-gradient(135deg, rgba(255,45,120,0.1), rgba(0,255,231,0.1));
      opacity: 0; transition: opacity 0.3s ease;
    }
    .social a:hover {
      border-color: var(--pink); color: var(--pink);
      box-shadow: var(--glow-pink);
    }
    .social a:hover::after { opacity: 1; }

    /* ── Footer ── */
    .footer-line {
      margin-top: 5rem; text-align: center;
      font-family: "Share Tech Mono", monospace;
      font-size: 0.5rem; color: rgba(0,255,231,0.18);
      letter-spacing: 0.4em; text-transform: uppercase;
    }
    .footer-line span {
      color: var(--pink); opacity: 0.4;
      animation: cursorBlink 1.2s step-end infinite;
    }
    @keyframes cursorBlink { 0%,100% { opacity:0.4; } 50% { opacity:0; } }

    /* ── Animations ── */
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(24px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    .fade-in { animation: fadeUp 0.7s ease-out both; }

    /* ── Responsive ── */
    @media (max-width: 640px) {
      .container { padding: 5rem 1rem 4rem; }
      .header h1 { font-size: 1.8rem; }
      .projects-grid { grid-template-columns: 1fr; }
      .hud-c, .hud-bar { display: none; }
    }

    {{CUSTOM_CSS}}
  </style>
</head>
<body>

  <!-- Background layers -->
  <div class="grid-bg"></div>
  <div class="grid-floor"></div>
  <div class="amb-1"></div>
  <div class="amb-2"></div>

  <!-- HUD -->
  <div class="hud-c tl"></div>
  <div class="hud-c tr"></div>
  <div class="hud-c bl"></div>
  <div class="hud-c br"></div>
  <div class="hud-bar">NEO://PORTFOLIO_SYSTEM &nbsp;|&nbsp; STATUS: ONLINE &nbsp;|&nbsp; ACCESS: GRANTED</div>

  <div class="container">

    <!-- ── Header ── -->
    <header class="header">
      <h1 data-text="{{NAME}}">{{NAME}}</h1>
      <div class="header__role">&lt; {{TITLE}} /&gt;</div>
      <div class="header__sep"></div>
      <div class="header__bio">{{BIO}}</div>
    </header>

    <!-- ── Skills ── -->
    <div class="section-title">SYSTEMS<div class="line"></div>SKILLS</div>
    <div class="skills">{{SKILLS}}</div>

    <!-- ── Projects ── -->
    <div class="section-title">NODES<div class="line"></div>PROJECTS</div>
    <div class="projects-grid">{{PROJECTS}}</div>

    <!-- ── Social ── -->
    <div style="text-align:center;">
      <div class="section-title" style="justify-content:center;">UPLINK<div class="line"></div>CONNECT</div>
      <div class="social">{{SOCIAL}}</div>
    </div>


  </div>

  <script>
    // Wrap skill text in span for invert animation
    document.querySelectorAll('.skill').forEach(el => {
      el.innerHTML = '<span>' + el.textContent + '</span>';
    });

    // Add sweep div to each project
    document.querySelectorAll('.project').forEach((el, i) => {
      const sweep = document.createElement('div');
      sweep.className = 'sweep';
      el.prepend(sweep);

      // Add project ID
      const id = document.createElement('div');
      id.className = 'project__id';
      id.textContent = 'PROJ_' + String(i + 1).padStart(3, '0');
      el.prepend(id);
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

    // Mouse-tracked ambient glow
    document.addEventListener('mousemove', (e) => {
      const x = e.clientX / window.innerWidth;
      const y = e.clientY / window.innerHeight;
      document.querySelector('.amb-1').style.transform =
        'translate(' + (x * 40) + 'px, ' + (y * 30) + 'px)';
      document.querySelector('.amb-2').style.transform =
        'translate(-' + (x * 30) + 'px, -' + (y * 20) + 'px)';
    });
  </script>
</body>
</html>`;
