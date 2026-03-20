/**
 * templates/aerospace.ts
 * ─────────────────────────────────────────────────────────────
 * Cinematic Aerospace template — deep space HUD, mission control UX,
 * orbital animations, nebula glows, and scanline overlays.
 */

export const aerospaceTemplate = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{{NAME}} — Portfolio</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@300;400;600;700;900&family=Exo+2:ital,wght@0,200;0,300;0,400;1,300&display=swap" rel="stylesheet" />
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --void:        #00000f;
      --deep-space:  #010818;
      --nebula:      #0a0f2e;
      --ion:         #00d4ff;
      --plasma:      #7b5ea7;
      --pulsar:      #4f8ef7;
      --starlight:   #e8f0ff;
      --mist:        #8899bb;
      --glow-ion:    0 0 8px #00d4ff, 0 0 24px rgba(0,212,255,0.35), 0 0 60px rgba(0,212,255,0.12);
      --glow-plasma: 0 0 8px #7b5ea7, 0 0 30px rgba(123,94,167,0.4);
      --glow-card:   0 0 40px rgba(0,212,255,0.06), 0 30px 60px rgba(0,0,0,0.7);
    }

    /* ── Base ── */
    html { scroll-behavior: smooth; }
    body {
      font-family: "Exo 2", "Helvetica Neue", sans-serif;
      background: var(--void);
      color: var(--starlight);
      line-height: 1.7;
      min-height: 100vh;
      overflow-x: hidden;
      cursor: crosshair;
    }

    /* ── Deep space background layers ── */
    .space-bg {
      position: fixed; inset: 0; z-index: 0; pointer-events: none;
      background:
        radial-gradient(ellipse 80% 60% at 50% 100%, rgba(79,142,247,0.08) 0%, transparent 60%),
        radial-gradient(ellipse 50% 40% at 80% 20%, rgba(123,94,167,0.12) 0%, transparent 55%),
        radial-gradient(ellipse 60% 50% at 10% 60%, rgba(0,212,255,0.05) 0%, transparent 50%),
        radial-gradient(ellipse at center, #010818 0%, #00000f 100%);
    }

    /* Animated nebula pulse */
    .nebula-pulse {
      position: fixed; inset: 0; z-index: 0; pointer-events: none;
      background:
        radial-gradient(ellipse 40% 30% at 70% 30%, rgba(123,94,167,0.07) 0%, transparent 70%),
        radial-gradient(ellipse 30% 20% at 20% 70%, rgba(0,212,255,0.05) 0%, transparent 70%);
      animation: nebulaDrift 18s ease-in-out infinite alternate;
    }
    @keyframes nebulaDrift {
      from { opacity: 0.6; transform: scale(1) rotate(0deg); }
      to   { opacity: 1;   transform: scale(1.08) rotate(1deg); }
    }

    /* Star field — three layers for parallax depth */
    .stars-1, .stars-2, .stars-3 {
      position: fixed; inset: 0; z-index: 0; pointer-events: none;
    }
    .stars-1 {
      background-image:
        radial-gradient(1px 1px at 15%  8%, rgba(255,255,255,0.9), transparent),
        radial-gradient(1px 1px at 42% 22%, rgba(255,255,255,0.7), transparent),
        radial-gradient(1px 1px at 71% 14%, rgba(255,255,255,0.8), transparent),
        radial-gradient(1px 1px at 88% 35%, rgba(255,255,255,0.6), transparent),
        radial-gradient(1px 1px at 28% 55%, rgba(255,255,255,0.5), transparent),
        radial-gradient(1px 1px at 60% 48%, rgba(255,255,255,0.9), transparent),
        radial-gradient(1px 1px at  5% 72%, rgba(255,255,255,0.7), transparent),
        radial-gradient(1px 1px at 93% 68%, rgba(255,255,255,0.8), transparent),
        radial-gradient(1px 1px at 50% 82%, rgba(255,255,255,0.6), transparent),
        radial-gradient(1px 1px at 35% 91%, rgba(255,255,255,0.5), transparent),
        radial-gradient(1px 1px at 79% 88%, rgba(255,255,255,0.7), transparent),
        radial-gradient(1.5px 1.5px at 22% 38%, rgba(200,220,255,0.9), transparent),
        radial-gradient(1.5px 1.5px at 65% 72%, rgba(200,220,255,0.8), transparent);
      background-size: 100% 100%;
      animation: starDrift1 120s linear infinite;
    }
    .stars-2 {
      background-image:
        radial-gradient(1px 1px at 10% 18%, rgba(255,255,255,0.5), transparent),
        radial-gradient(1px 1px at 55% 32%, rgba(255,255,255,0.4), transparent),
        radial-gradient(1px 1px at 80% 52%, rgba(255,255,255,0.6), transparent),
        radial-gradient(1px 1px at 30% 65%, rgba(255,255,255,0.5), transparent),
        radial-gradient(1px 1px at 68% 78%, rgba(255,255,255,0.4), transparent),
        radial-gradient(1px 1px at 45% 12%, rgba(255,255,255,0.6), transparent),
        radial-gradient(2px 2px at 90% 10%, rgba(0,212,255,0.6), transparent),
        radial-gradient(2px 2px at 12% 90%, rgba(123,94,167,0.6), transparent);
      background-size: 100% 100%;
      animation: starDrift2 200s linear infinite;
    }
    .stars-3 {
      background-image:
        radial-gradient(2px 2px at 25% 25%, rgba(255,255,255,0.3), transparent),
        radial-gradient(2px 2px at 75% 75%, rgba(255,255,255,0.25), transparent),
        radial-gradient(2px 2px at 50% 10%, rgba(255,255,255,0.3), transparent),
        radial-gradient(1px 1px at 85%  5%, rgba(200,220,255,0.5), transparent),
        radial-gradient(1px 1px at  3% 45%, rgba(200,220,255,0.4), transparent);
      background-size: 100% 100%;
      animation: starDrift3 300s linear infinite;
    }
    @keyframes starDrift1 { from { transform: translateY(0);    } to { transform: translateY(-12px); } }
    @keyframes starDrift2 { from { transform: translateY(0);    } to { transform: translateY(-20px); } }
    @keyframes starDrift3 { from { transform: translateY(0);    } to { transform: translateY(-6px);  } }

    /* Scanline overlay */
    body::after {
      content: ""; position: fixed; inset: 0; z-index: 1; pointer-events: none;
      background: repeating-linear-gradient(
        to bottom,
        transparent 0px,
        transparent 3px,
        rgba(0,0,0,0.07) 3px,
        rgba(0,0,0,0.07) 4px
      );
    }

    /* ── HUD corner brackets ── */
    .hud-corner {
      position: fixed; width: 40px; height: 40px; z-index: 10; pointer-events: none;
      opacity: 0.5;
    }
    .hud-corner--tl { top: 20px; left: 20px; border-top: 1px solid var(--ion); border-left: 1px solid var(--ion); }
    .hud-corner--tr { top: 20px; right: 20px; border-top: 1px solid var(--ion); border-right: 1px solid var(--ion); }
    .hud-corner--bl { bottom: 20px; left: 20px; border-bottom: 1px solid var(--ion); border-left: 1px solid var(--ion); }
    .hud-corner--br { bottom: 20px; right: 20px; border-bottom: 1px solid var(--ion); border-right: 1px solid var(--ion); }

    /* HUD status bar */
    .hud-status {
      position: fixed; top: 20px; left: 50%; transform: translateX(-50%);
      z-index: 10; font-family: "Orbitron", monospace;
      font-size: 0.55rem; letter-spacing: 0.25em; color: rgba(0,212,255,0.45);
      pointer-events: none; white-space: nowrap;
    }
    .hud-status span { animation: hudBlink 3s ease-in-out infinite; }
    @keyframes hudBlink {
      0%, 90%, 100% { opacity: 0.45; }
      45%            { opacity: 0.9; }
    }

    /* ── Layout ── */
    .container {
      max-width: 960px; margin: 0 auto;
      padding: 7rem 1.5rem 6rem;
      position: relative; z-index: 2;
    }

    /* ── Header ── */
    .header { text-align: center; margin-bottom: 7rem; }

    .header__orbit {
      width: 90px; height: 90px; margin: 0 auto 2.5rem;
      position: relative;
    }
    .orbit-ring {
      position: absolute; inset: 0; border-radius: 50%;
      border: 1px solid rgba(0,212,255,0.2);
      animation: orbitSpin 8s linear infinite;
    }
    .orbit-ring::before {
      content: ""; position: absolute;
      width: 6px; height: 6px; border-radius: 50%;
      background: var(--ion); box-shadow: var(--glow-ion);
      top: -3px; left: 50%; transform: translateX(-50%);
    }
    .orbit-ring:nth-child(2) {
      inset: 12px;
      border-color: rgba(123,94,167,0.25);
      animation-duration: 5s; animation-direction: reverse;
    }
    .orbit-ring:nth-child(2)::before { background: var(--plasma); box-shadow: var(--glow-plasma); }
    .orbit-core {
      position: absolute; inset: 22px; border-radius: 50%;
      background: radial-gradient(circle, rgba(0,212,255,0.15) 0%, rgba(0,0,15,0.8) 100%);
      border: 1px solid rgba(0,212,255,0.15);
      display: flex; align-items: center; justify-content: center;
    }
    .orbit-core-dot {
      width: 10px; height: 10px; border-radius: 50%;
      background: var(--ion); box-shadow: var(--glow-ion);
      animation: corePulse 2s ease-in-out infinite;
    }
    @keyframes orbitSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
    @keyframes corePulse {
      0%, 100% { transform: scale(1);    opacity: 1; }
      50%       { transform: scale(1.4); opacity: 0.7; }
    }

    .header h1 {
      font-family: "Orbitron", monospace;
      font-size: clamp(2.2rem, 6vw, 4.2rem);
      font-weight: 700; letter-spacing: 0.15em; text-transform: uppercase;
      background: linear-gradient(135deg, #ffffff 0%, #a8c8ff 40%, var(--ion) 100%);
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
      background-clip: text;
      margin-bottom: 0.75rem;
      animation: fadeUp 0.8s ease-out 0.2s both;
    }

    .header__role {
      font-family: "Orbitron", monospace;
      font-size: 0.75rem; color: var(--ion);
      letter-spacing: 0.45em; text-transform: uppercase; font-weight: 400;
      margin-bottom: 2.5rem; opacity: 0.85;
      text-shadow: var(--glow-ion);
      animation: fadeUp 0.8s ease-out 0.4s both;
    }

    .header__bio {
      font-size: 1.05rem; color: var(--mist); max-width: 580px; margin: 0 auto;
      font-weight: 300; line-height: 1.9; font-style: italic;
      animation: fadeUp 0.8s ease-out 0.6s both;
    }

    /* ── Section titles ── */
    .section-title {
      font-family: "Orbitron", monospace;
      font-size: 0.65rem; color: var(--ion);
      letter-spacing: 0.5em; text-transform: uppercase; font-weight: 600;
      margin-bottom: 2.5rem;
      display: flex; align-items: center; gap: 1.2rem;
      text-shadow: 0 0 12px rgba(0,212,255,0.5);
    }
    .section-title::before {
      content: "//"; color: rgba(0,212,255,0.3); font-size: 0.9rem; letter-spacing: 0;
    }
    .section-title::after {
      content: ""; flex: 1; height: 1px;
      background: linear-gradient(to right, rgba(0,212,255,0.4), rgba(0,212,255,0.08), transparent);
    }

    /* ── Skills ── */
    .skills {
      display: flex; flex-wrap: wrap; gap: 0.75rem;
      margin-bottom: 6rem; justify-content: center;
    }
    .skill {
      padding: 0.45rem 1.25rem; border-radius: 3px;
      border: 1px solid rgba(0,212,255,0.18);
      background: rgba(0,212,255,0.04);
      backdrop-filter: blur(12px);
      font-family: "Orbitron", monospace;
      font-size: 0.65rem; letter-spacing: 0.18em; color: var(--mist);
      text-transform: uppercase;
      transition: all 0.35s ease;
      position: relative; overflow: hidden;
    }
    .skill::before {
      content: ""; position: absolute;
      top: 0; left: -100%; width: 100%; height: 100%;
      background: linear-gradient(90deg, transparent, rgba(0,212,255,0.08), transparent);
      transition: left 0.5s ease;
    }
    .skill:hover::before { left: 100%; }
    .skill:hover {
      color: var(--ion); border-color: rgba(0,212,255,0.55);
      box-shadow: var(--glow-ion), inset 0 0 20px rgba(0,212,255,0.04);
      transform: translateY(-3px);
    }

    /* ── Projects ── */
    .projects { display: flex; flex-direction: column; gap: 2rem; margin-bottom: 6rem; }
    .project {
      background: rgba(1,8,24,0.6);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(0,212,255,0.1);
      border-radius: 4px;
      padding: 2.5rem;
      transition: all 0.45s ease;
      position: relative; overflow: hidden;
    }
    /* Left accent bar */
    .project::before {
      content: ""; position: absolute;
      top: 0; left: 0; width: 3px; height: 100%;
      background: linear-gradient(to bottom, var(--ion), var(--plasma), transparent);
      opacity: 0; transition: opacity 0.45s ease;
    }
    /* Top scan line on hover */
    .project::after {
      content: ""; position: absolute;
      top: 0; left: 0; right: 0; height: 1px;
      background: linear-gradient(to right, transparent, var(--ion), transparent);
      opacity: 0; transition: opacity 0.45s ease;
    }
    .project:hover {
      border-color: rgba(0,212,255,0.25);
      box-shadow: var(--glow-card);
      transform: translateY(-4px) translateX(2px);
    }
    .project:hover::before { opacity: 1; }
    .project:hover::after  { opacity: 1; }

    .project__header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1rem; flex-wrap: wrap; gap: 0.5rem; }
    .project-title {
      font-family: "Orbitron", monospace;
      font-size: 1.15rem; font-weight: 600; letter-spacing: 0.06em; color: #fff;
    }
    .project-id {
      font-family: "Orbitron", monospace;
      font-size: 0.55rem; color: rgba(0,212,255,0.4);
      letter-spacing: 0.2em; padding-top: 0.2rem;
    }
    .project-desc { font-size: 0.95rem; color: var(--mist); font-weight: 300; margin-bottom: 1.75rem; line-height: 1.8; }
    .project-stack { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 2rem; }
    .project-stack span {
      font-family: "Orbitron", monospace;
      font-size: 0.6rem; letter-spacing: 0.12em; color: var(--ion);
      background: rgba(0,212,255,0.07);
      border: 1px solid rgba(0,212,255,0.2);
      padding: 0.25rem 0.7rem; border-radius: 2px; text-transform: uppercase;
    }
    .project-links { display: flex; gap: 2rem; }
    .project-links a {
      font-family: "Orbitron", monospace;
      color: var(--mist); text-decoration: none;
      font-size: 0.6rem; letter-spacing: 0.2em; text-transform: uppercase;
      display: flex; align-items: center; gap: 0.5rem;
      transition: all 0.3s ease; position: relative;
    }
    .project-links a::before { content: "›"; font-size: 1rem; color: var(--ion); }
    .project-links a:hover { color: var(--ion); text-shadow: 0 0 8px rgba(0,212,255,0.6); }

    /* ── Social / Contact ── */
    .contact-section { text-align: center; }
    .social {
      display: flex; justify-content: center; gap: 2.5rem;
      flex-wrap: wrap; margin-top: 0.5rem;
    }
    .social a {
      font-family: "Orbitron", monospace;
      color: var(--mist); text-decoration: none;
      font-size: 0.65rem; letter-spacing: 0.3em; text-transform: uppercase;
      transition: all 0.35s ease;
      display: flex; flex-direction: column; align-items: center; gap: 0.5rem;
      padding: 1rem 1.5rem;
      border: 1px solid rgba(0,212,255,0.1);
      border-radius: 3px;
      background: rgba(0,212,255,0.02);
      backdrop-filter: blur(10px);
      position: relative; overflow: hidden;
    }
    .social a::before {
      content: "▶"; font-size: 0.6rem; color: var(--ion); opacity: 0;
      transition: opacity 0.3s ease;
    }
    .social a:hover {
      color: var(--ion);
      border-color: rgba(0,212,255,0.4);
      box-shadow: var(--glow-ion);
      transform: translateY(-3px);
    }
    .social a:hover::before { opacity: 1; }

    /* ── Footer line ── */
    .footer-line {
      margin-top: 5rem; text-align: center;
      font-family: "Orbitron", monospace;
      font-size: 0.5rem; color: rgba(0,212,255,0.2);
      letter-spacing: 0.4em; text-transform: uppercase;
    }

    /* ── Animations ── */
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(28px); }
      to   { opacity: 1; transform: translateY(0); }
    }

    .fade-in { animation: fadeUp 0.8s ease-out both; }

    /* ── Responsive ── */
    @media (max-width: 640px) {
      .container { padding: 5rem 1.25rem 4rem; }
      .header h1 { letter-spacing: 0.08em; }
      .project { padding: 1.75rem; }
      .project__header { flex-direction: column; }
      .social { gap: 1rem; }
      .social a { padding: 0.75rem 1rem; }
      .hud-corner, .hud-status { display: none; }
    }

    {{CUSTOM_CSS}}
  </style>
</head>
<body>

  <!-- Space layers -->
  <div class="space-bg"></div>
  <div class="nebula-pulse"></div>
  <div class="stars-1"></div>
  <div class="stars-2"></div>
  <div class="stars-3"></div>

  <!-- HUD Overlay -->
  <div class="hud-corner hud-corner--tl"></div>
  <div class="hud-corner hud-corner--tr"></div>
  <div class="hud-corner hud-corner--bl"></div>
  <div class="hud-corner hud-corner--br"></div>
  <div class="hud-status"><span>SYS:ONLINE // UPLINK ACTIVE // PORTFOLIO v2.0</span></div>

  <div class="container">

    <!-- ── Header ── -->
    <header class="header">
      <div class="header__orbit">
        <div class="orbit-ring"></div>
        <div class="orbit-ring"></div>
        <div class="orbit-core"><div class="orbit-core-dot"></div></div>
      </div>
      <h1>{{NAME}}</h1>
      <div class="header__role">{{TITLE}}</div>
      <div class="header__bio">{{BIO}}</div>
    </header>

    <!-- ── Skills ── -->
    <div class="section-title">SYSTEM CAPABILITIES</div>
    <div class="skills">{{SKILLS}}</div>

    <!-- ── Projects ── -->
    <div class="section-title">Projects</div>
    <div class="projects">{{PROJECTS}}</div>

    <!-- ── Social ── -->
    <div class="contact-section">
      <div class="section-title" style="justify-content:center;">COMMUNICATIONS LINK</div>
      <div class="social">{{SOCIAL}}</div>
    </div>

    <div class="footer-line">END OF TRANSMISSION // {{NAME}} // PORTFOLIO</div>

  </div>

  <script>
    // Staggered fade-in on scroll for projects and skills
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          entry.target.style.animationDelay = (i * 0.1) + 's';
          entry.target.classList.add('fade-in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.project, .skill, .social a').forEach(el => {
      el.style.opacity = '0';
      observer.observe(el);
    });

    // Subtle cursor-tracking nebula glow
    document.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth)  * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      document.querySelector('.nebula-pulse').style.backgroundPosition = x + '% ' + y + '%';
    });
  </script>
</body>
</html>`;
