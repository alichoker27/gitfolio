/**
 * templates/gradient.ts
 * ─────────────────────────────────────────────────────────────
 * Modern Gradient theme — animated mesh hero, glassmorphism cards,
 * fluid orb backgrounds, and vibrant frontend-dev aesthetic.
 */

export const gradientTemplate = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{{NAME}} — Portfolio</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,700;1,9..144,300&display=swap" rel="stylesheet" />
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --violet:   #6c47ff;
      --purple:   #9333ea;
      --pink:     #ec4899;
      --indigo:   #4f46e5;
      --sky:      #0ea5e9;
      --ink:      #0f0f1a;
      --ink-mid:  #374151;
      --ink-soft: #6b7280;
      --surface:  #f8fafc;
      --white:    #ffffff;
    }

    html { scroll-behavior: smooth; }

    body {
      font-family: "Outfit", system-ui, sans-serif;
      background: var(--surface);
      color: var(--ink);
      line-height: 1.7;
      -webkit-font-smoothing: antialiased;
      overflow-x: hidden;
    }

    /* ── Animated gradient hero ── */
    .hero {
      position: relative;
      padding: 7rem 1.5rem 5rem;
      text-align: center;
      color: white;
      overflow: hidden;
      isolation: isolate;
    }

    /* Base gradient */
    .hero__bg {
      position: absolute; inset: 0; z-index: -3;
      background: linear-gradient(135deg, #1a0533 0%, #0d1b4b 40%, #0a2a4a 70%, #1a0533 100%);
    }

    /* Animated mesh orbs */
    .orb {
      position: absolute; border-radius: 50%;
      filter: blur(70px); opacity: 0.55; z-index: -2;
      animation: orbFloat linear infinite;
    }
    .orb-1 {
      width: 600px; height: 600px; top: -200px; left: -100px;
      background: radial-gradient(circle, #6c47ff, #9333ea);
      animation-duration: 20s;
    }
    .orb-2 {
      width: 500px; height: 500px; top: -100px; right: -150px;
      background: radial-gradient(circle, #ec4899, #f43f5e);
      animation-duration: 25s; animation-direction: reverse;
    }
    .orb-3 {
      width: 400px; height: 400px; bottom: -150px; left: 30%;
      background: radial-gradient(circle, #0ea5e9, #6c47ff);
      animation-duration: 18s;
    }
    @keyframes orbFloat {
      0%   { transform: translate(0, 0) scale(1); }
      33%  { transform: translate(30px, -20px) scale(1.05); }
      66%  { transform: translate(-20px, 15px) scale(0.97); }
      100% { transform: translate(0, 0) scale(1); }
    }

    /* Noise texture overlay */
    .hero::before {
      content: ""; position: absolute; inset: 0; z-index: -1;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
      background-repeat: repeat; background-size: 200px 200px;
      opacity: 0.4;
    }

    /* Bottom fade */
    .hero::after {
      content: ""; position: absolute; bottom: 0; left: 0; right: 0; height: 120px; z-index: -1;
      background: linear-gradient(to bottom, transparent, var(--surface));
    }

    /* Avatar */
    .avatar {
      width: 88px; height: 88px; border-radius: 50%;
      background: rgba(255,255,255,0.12);
      backdrop-filter: blur(16px);
      margin: 0 auto 2rem;
      display: flex; align-items: center; justify-content: center;
      font-size: 2rem; font-weight: 800; color: white;
      border: 2px solid rgba(255,255,255,0.35);
      box-shadow: 0 0 0 6px rgba(255,255,255,0.06), 0 20px 40px rgba(0,0,0,0.3);
      animation: avatarFloat 6s ease-in-out infinite;
      position: relative; z-index: 1;
    }
    .avatar::after {
      content: ""; position: absolute; inset: -4px; border-radius: 50%;
      border: 1px solid rgba(255,255,255,0.15);
      animation: avatarRing 6s ease-in-out infinite;
    }
    @keyframes avatarFloat {
      0%,100% { transform: translateY(0); }
      50%      { transform: translateY(-8px); }
    }
    @keyframes avatarRing {
      0%,100% { transform: translateY(0) scale(1); opacity: 0.5; }
      50%      { transform: translateY(-8px) scale(1.04); opacity: 0.2; }
    }

    .hero h1 {
      font-family: "Outfit", sans-serif;
      font-size: clamp(2.4rem, 6vw, 3.75rem);
      font-weight: 900; letter-spacing: -0.04em;
      color: white; line-height: 1.05;
      margin-bottom: 0.75rem;
      position: relative; z-index: 1;
      animation: fadeUp 0.7s ease-out 0.1s both;
    }

    .hero__role {
      display: inline-flex; align-items: center; gap: 0.5rem;
      background: rgba(255,255,255,0.12);
      backdrop-filter: blur(12px);
      border: 1px solid rgba(255,255,255,0.22);
      border-radius: 100px; padding: 0.45rem 1.4rem;
      font-size: 0.92rem; font-weight: 500; color: rgba(255,255,255,0.92);
      margin-bottom: 1.5rem;
      position: relative; z-index: 1;
      animation: fadeUp 0.7s ease-out 0.25s both;
    }
    .hero__role::before {
      content: ""; width: 6px; height: 6px; border-radius: 50%;
      background: #4ade80;
      box-shadow: 0 0 6px #4ade80;
      animation: ping 2s ease-in-out infinite;
    }
    @keyframes ping {
      0%,100% { transform: scale(1); opacity:1; }
      50%      { transform: scale(1.5); opacity:0.5; }
    }

    .hero__bio {
      font-family: "Fraunces", Georgia, serif;
      font-size: 1.05rem; font-weight: 300; font-style: italic;
      max-width: 580px; margin: 0 auto;
      color: rgba(255,255,255,0.72); line-height: 1.9;
      position: relative; z-index: 1;
      animation: fadeUp 0.7s ease-out 0.4s both;
    }

    /* ── Container ── */
    .container {
      max-width: 840px; margin: 0 auto;
      padding: 3rem 1.5rem 6rem;
    }

    /* ── Section headings ── */
    .section-head {
      display: flex; align-items: center; gap: 1rem;
      margin-bottom: 2rem;
    }
    .section-head__title {
      font-size: 1.4rem; font-weight: 800; color: var(--ink);
      letter-spacing: -0.02em; white-space: nowrap;
    }
    .section-head__line {
      flex: 1; height: 1px;
      background: linear-gradient(to right, rgba(108,71,255,0.25), transparent);
    }
    .section-head__pill {
      font-size: 0.62rem; font-weight: 600; letter-spacing: 0.12em;
      text-transform: uppercase; color: var(--violet);
      background: rgba(108,71,255,0.08); border: 1px solid rgba(108,71,255,0.2);
      padding: 0.2rem 0.75rem; border-radius: 100px;
      white-space: nowrap;
    }

    section { margin-bottom: 4rem; }

    /* ── Skills ── */
    .skills { display: flex; flex-wrap: wrap; gap: 0.6rem; }
    .skill {
      padding: 0.4rem 1.1rem;
      background: white;
      border: 1px solid rgba(108,71,255,0.15);
      border-radius: 100px;
      font-size: 0.82rem; font-weight: 600; color: var(--indigo);
      box-shadow: 0 2px 8px rgba(108,71,255,0.06);
      transition: all 0.28s cubic-bezier(0.16,1,0.3,1); cursor: default;
    }
    .skill:hover {
      transform: translateY(-3px) scale(1.04);
      background: linear-gradient(135deg, rgba(108,71,255,0.08), rgba(147,51,234,0.08));
      border-color: rgba(108,71,255,0.35);
      box-shadow: 0 8px 20px rgba(108,71,255,0.15);
      color: var(--violet);
    }

    /* ── Projects grid ── */
    .projects-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
      gap: 1.5rem;
    }

    .project {
      background: white;
      backdrop-filter: blur(12px);
      border-radius: 20px; padding: 2rem;
      border: 1px solid rgba(0,0,0,0.06);
      box-shadow: 0 4px 24px rgba(0,0,0,0.05);
      transition: all 0.4s cubic-bezier(0.16,1,0.3,1);
      position: relative; overflow: hidden;
    }

    /* Gradient top shimmer */
    .project::before {
      content: ""; position: absolute;
      top: 0; left: 0; right: 0; height: 3px;
      background: linear-gradient(to right, var(--violet), var(--pink), var(--sky));
      opacity: 0; transition: opacity 0.35s ease;
    }
    /* Subtle background tint on hover */
    .project::after {
      content: ""; position: absolute; inset: 0; z-index: 0; border-radius: 20px;
      background: linear-gradient(135deg, rgba(108,71,255,0.02), rgba(236,72,153,0.02));
      opacity: 0; transition: opacity 0.35s ease;
    }
    .project > * { position: relative; z-index: 1; }
    .project:hover {
      transform: translateY(-6px);
      box-shadow: 0 20px 50px rgba(108,71,255,0.14), 0 8px 20px rgba(0,0,0,0.07);
      border-color: rgba(108,71,255,0.2);
    }
    .project:hover::before { opacity: 1; }
    .project:hover::after  { opacity: 1; }

    .project-title {
      font-size: 1.1rem; font-weight: 800; color: var(--ink);
      letter-spacing: -0.02em; margin-bottom: 0.5rem;
    }
    .project-desc {
      font-size: 0.88rem; color: var(--ink-soft);
      line-height: 1.75; margin-bottom: 1.25rem;
    }
    .project-stack { display: flex; flex-wrap: wrap; gap: 0.4rem; margin-bottom: 1.25rem; }
    .project-stack span {
      font-size: 0.72rem; font-weight: 600;
      background: #f1f5f9; color: var(--indigo);
      padding: 0.22rem 0.7rem; border-radius: 6px;
      border: 1px solid rgba(79,70,229,0.12);
    }
    .project-links { display: flex; gap: 1.25rem; }
    .project-links a {
      font-size: 0.8rem; font-weight: 700; color: var(--violet);
      text-decoration: none;
      display: flex; align-items: center; gap: 0.3rem;
      transition: all 0.2s ease;
    }
    .project-links a::after { content: "↗"; font-size: 0.75rem; opacity: 0.7; }
    .project-links a:hover { color: var(--purple); transform: translateX(2px); }

    /* ── Social ── */
    .social { display: flex; flex-wrap: wrap; gap: 0.75rem; }
    .social a {
      padding: 0.6rem 1.6rem;
      background: linear-gradient(135deg, var(--violet), var(--purple));
      color: white; text-decoration: none;
      border-radius: 10px; font-size: 0.85rem; font-weight: 600;
      box-shadow: 0 4px 14px rgba(108,71,255,0.3);
      transition: all 0.3s ease; position: relative; overflow: hidden;
    }
    .social a::before {
      content: ""; position: absolute;
      top: 0; left: -100%; width: 100%; height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
      transition: left 0.5s ease;
    }
    .social a:hover { transform: translateY(-3px); box-shadow: 0 10px 28px rgba(108,71,255,0.4); }
    .social a:hover::before { left: 100%; }

    /* ── Scroll reveal ── */
    .fade-in { animation: fadeUp 0.65s cubic-bezier(0.16,1,0.3,1) both; }
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(20px); }
      to   { opacity: 1; transform: translateY(0); }
    }

    /* ── Responsive ── */
    @media (max-width: 640px) {
      .hero { padding: 5rem 1.25rem 4rem; }
      .projects-grid { grid-template-columns: 1fr; }
      .container { padding: 2rem 1.25rem 4rem; }
    }

    {{CUSTOM_CSS}}
  </style>
</head>
<body>

  <!-- ── Hero ── -->
  <div class="hero">
    <div class="hero__bg"></div>
    <div class="orb orb-1"></div>
    <div class="orb orb-2"></div>
    <div class="orb orb-3"></div>
    <div class="avatar">{{INITIAL}}</div>
    <h1>{{NAME}}</h1>
    <div class="hero__role">{{TITLE}}</div>
    <p class="hero__bio">{{BIO}}</p>
  </div>

  <!-- ── Content ── -->
  <div class="container">

    <section>
      <div class="section-head">
        <div class="section-head__title">Skills</div>
        <div class="section-head__line"></div>
        <div class="section-head__pill">Expertise</div>
      </div>
      <div class="skills">{{SKILLS}}</div>
    </section>

    <section>
      <div class="section-head">
        <div class="section-head__title">Projects</div>
        <div class="section-head__line"></div>
        <div class="section-head__pill">Selected Work</div>
      </div>
      <div class="projects-grid">{{PROJECTS}}</div>
    </section>

    <section>
      <div class="section-head">
        <div class="section-head__title">Connect</div>
        <div class="section-head__line"></div>
        <div class="section-head__pill">Let's Talk</div>
      </div>
      <div class="social">{{SOCIAL}}</div>
    </section>

  </div>

  <script>
    // Staggered scroll reveal
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          entry.target.style.animationDelay = (i * 0.09) + 's';
          entry.target.classList.add('fade-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.project, .skill, .social a').forEach(el => {
      el.style.opacity = '0';
      io.observe(el);
    });

    // Subtle mouse parallax on hero orbs
    const hero = document.querySelector('.hero');
    const orbs  = document.querySelectorAll('.orb');
    hero && hero.addEventListener('mousemove', (e) => {
      const rect = hero.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width  - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      orbs.forEach((orb, i) => {
        const depth = (i + 1) * 18;
        orb.style.transform = 'translate(' + (x * depth) + 'px, ' + (y * depth) + 'px)';
      });
    });
    hero && hero.addEventListener('mouseleave', () => {
      orbs.forEach(orb => orb.style.transform = '');
    });
  </script>
</body>
</html>`;
