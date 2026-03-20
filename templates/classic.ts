/**
 * templates/classic.ts
 * ─────────────────────────────────────────────────────────────
 * Classic Professional template — refined navy sidebar, editorial
 * typography, subtle gold accents, and executive-grade polish.
 */

export const classicTemplate = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{{NAME}} — Portfolio</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,300;1,400&family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet" />
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --navy:        #111d35;
      --navy-mid:    #1c2f52;
      --navy-light:  #253a64;
      --gold:        #c9a84c;
      --gold-dim:    rgba(201,168,76,0.35);
      --cream:       #f7f5f0;
      --paper:       #ffffff;
      --ink:         #1e1e1e;
      --ink-mid:     #444c58;
      --ink-light:   #6b7585;
      --rule:        #e4e0d8;
      --sidebar-w:   300px;
    }

    html { scroll-behavior: smooth; }

    body {
      font-family: "DM Sans", sans-serif;
      background: var(--cream);
      color: var(--ink);
      line-height: 1.7;
      min-height: 100vh;
    }

    /* ── Page wrapper ── */
    .page {
      max-width: 980px;
      margin: 2.5rem auto;
      background: var(--paper);
      display: grid;
      grid-template-columns: var(--sidebar-w) 1fr;
      min-height: calc(100vh - 5rem);
      border-radius: 2px;
      overflow: hidden;
      box-shadow:
        0 2px 4px rgba(0,0,0,0.04),
        0 12px 40px rgba(0,0,0,0.09),
        0 40px 80px rgba(0,0,0,0.06);
      animation: pageReveal 0.9s cubic-bezier(0.16, 1, 0.3, 1) both;
    }
    @keyframes pageReveal {
      from { opacity: 0; transform: translateY(20px); }
      to   { opacity: 1; transform: translateY(0); }
    }

    /* ── Sidebar ── */
    .sidebar {
      background: var(--navy);
      color: white;
      padding: 3.5rem 2.25rem;
      position: relative;
      display: flex;
      flex-direction: column;
      gap: 0;
    }

    /* Gold top accent bar */
    .sidebar::before {
      content: "";
      position: absolute; top: 0; left: 0; right: 0;
      height: 3px;
      background: linear-gradient(to right, var(--gold), rgba(201,168,76,0.3));
    }

    /* Subtle side vignette */
    .sidebar::after {
      content: "";
      position: absolute; top: 0; right: 0;
      width: 60px; height: 100%;
      background: linear-gradient(to right, transparent, rgba(0,0,0,0.15));
      pointer-events: none;
    }

    /* Name */
    .sidebar__name {
      font-family: "Cormorant Garamond", Georgia, serif;
      font-size: 2.1rem; font-weight: 600;
      color: #fff; line-height: 1.15;
      letter-spacing: 0.01em;
      margin-bottom: 0.5rem;
    }

    /* Gold rule under name */
    .sidebar__rule {
      width: 36px; height: 1px;
      background: var(--gold);
      margin: 0.75rem 0 0.85rem;
      box-shadow: 0 0 6px var(--gold-dim);
    }

    .sidebar__role {
      font-size: 0.72rem; color: rgba(201,168,76,0.85);
      text-transform: uppercase; letter-spacing: 0.18em;
      font-weight: 500; margin-bottom: 1.75rem;
    }

    .sidebar__bio {
      font-size: 0.88rem; color: rgba(255,255,255,0.58);
      line-height: 1.75; font-weight: 300;
      font-family: "Cormorant Garamond", serif;
      font-style: italic;
      padding-bottom: 2rem;
      border-bottom: 1px solid rgba(255,255,255,0.08);
    }

    /* Sidebar sections */
    .sidebar-section { margin-top: 2rem; }
    .sidebar-section__label {
      font-size: 0.6rem; text-transform: uppercase; letter-spacing: 0.25em;
      color: rgba(201,168,76,0.6); margin-bottom: 1.1rem; font-weight: 500;
      display: flex; align-items: center; gap: 0.75rem;
    }
    .sidebar-section__label::after {
      content: ""; flex: 1; height: 1px;
      background: rgba(255,255,255,0.08);
    }

    /* Skills */
    .sidebar .skills { display: flex; flex-wrap: wrap; gap: 0.5rem; }
    .sidebar .skill {
      font-family: "DM Mono", monospace;
      font-size: 0.68rem; background: rgba(255,255,255,0.06);
      color: rgba(255,255,255,0.65);
      padding: 0.3rem 0.75rem;
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 2px;
      transition: all 0.25s ease; cursor: default;
      letter-spacing: 0.05em;
    }
    .sidebar .skill:hover {
      background: var(--gold);
      color: var(--navy);
      border-color: var(--gold);
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(201,168,76,0.3);
    }

    /* Social links */
    .sidebar .social { display: flex; flex-direction: column; gap: 0.6rem; }
    .sidebar .social a {
      font-size: 0.8rem; color: rgba(255,255,255,0.5);
      text-decoration: none;
      transition: all 0.25s ease;
      display: flex; align-items: center; gap: 0.6rem;
      letter-spacing: 0.03em;
    }
    .sidebar .social a::before {
      content: "—";
      color: var(--gold); opacity: 0.5;
      font-size: 0.7rem;
      transition: all 0.25s ease;
    }
    .sidebar .social a:hover {
      color: #fff;
      transform: translateX(5px);
    }
    .sidebar .social a:hover::before { opacity: 1; }

    /* ── Main content ── */
    .main {
      padding: 3.5rem 3.5rem;
      background: var(--paper);
      position: relative;
    }

    /* Watermark initial */
    .main::before {
      content: attr(data-initial);
      position: absolute; bottom: 2rem; right: 2.5rem;
      font-family: "Cormorant Garamond", serif;
      font-size: 9rem; font-weight: 700; line-height: 1;
      color: rgba(17,29,53,0.035);
      pointer-events: none; user-select: none;
    }

    .main-section { margin-bottom: 3.5rem; }

    .main-section__title {
      font-family: "Cormorant Garamond", serif;
      font-size: 1.6rem; font-weight: 300;
      color: var(--navy); letter-spacing: 0.03em;
      margin-bottom: 0.4rem;
      display: flex; align-items: baseline; gap: 1rem;
    }
    .main-section__title::after {
      content: ""; flex: 1; height: 1px;
      background: linear-gradient(to right, var(--navy-light), transparent);
      opacity: 0.2;
      margin-bottom: 0.15rem;
    }

    .main-section__subtitle {
      font-size: 0.65rem; text-transform: uppercase; letter-spacing: 0.2em;
      color: var(--gold); font-weight: 500; margin-bottom: 2rem;
    }

    /* ── Project cards ── */
    .project {
      margin-bottom: 1.75rem; padding: 2rem 2rem;
      background: var(--paper);
      border: 1px solid var(--rule);
      border-left: 3px solid transparent;
      border-radius: 2px;
      transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
      position: relative;
    }
    .project::after {
      content: ""; position: absolute;
      bottom: 0; left: 0; right: 0; height: 1px;
      background: linear-gradient(to right, var(--gold), transparent);
      opacity: 0; transition: opacity 0.35s ease;
    }
    .project:hover {
      border-left-color: var(--gold);
      border-color: #d8d3c8;
      box-shadow: 0 8px 32px -8px rgba(17,29,53,0.12),
                  4px 0 0 0 var(--gold) inset;
      transform: translateY(-3px) translateX(2px);
    }
    .project:hover::after { opacity: 1; }

    .project__header {
      display: flex; justify-content: space-between;
      align-items: flex-start; gap: 1rem; margin-bottom: 0.6rem;
    }
    .project-title {
      font-family: "Cormorant Garamond", serif;
      font-size: 1.25rem; font-weight: 600; color: var(--navy);
      letter-spacing: 0.01em; line-height: 1.2;
    }
    .project-num {
      font-family: "DM Mono", monospace;
      font-size: 0.6rem; color: rgba(201,168,76,0.5);
      letter-spacing: 0.1em; padding-top: 0.25rem; white-space: nowrap;
    }

    .project-desc {
      font-size: 0.9rem; color: var(--ink-mid);
      line-height: 1.75; margin-bottom: 1.2rem;
    }

    .project-stack { display: flex; flex-wrap: wrap; gap: 0.4rem; margin-bottom: 1.25rem; }
    .project-stack span {
      font-family: "DM Mono", monospace;
      font-size: 0.68rem; color: var(--navy-mid);
      background: #eef1f7; padding: 0.25rem 0.7rem;
      border-radius: 2px; letter-spacing: 0.05em;
      border: 1px solid #dde3ee;
    }

    .project-links { display: flex; gap: 1.5rem; }
    .project-links a {
      font-size: 0.78rem; color: var(--navy);
      text-decoration: none; font-weight: 600;
      letter-spacing: 0.05em; text-transform: uppercase;
      position: relative; padding-bottom: 2px;
      transition: color 0.25s ease;
    }
    .project-links a::after {
      content: ""; position: absolute;
      left: 0; bottom: 0; width: 0; height: 1px;
      background: var(--gold); transition: width 0.3s ease;
    }
    .project-links a:hover { color: var(--gold); }
    .project-links a:hover::after { width: 100%; }

    /* ── Scroll reveal ── */
    .fade-in {
      animation: fadeUp 0.65s cubic-bezier(0.16, 1, 0.3, 1) both;
    }
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(16px); }
      to   { opacity: 1; transform: translateY(0); }
    }

    /* ── Responsive ── */
    @media (max-width: 700px) {
      .page { grid-template-columns: 1fr; margin: 0; border-radius: 0; }
      .sidebar { padding: 2.5rem 1.5rem; }
      .main { padding: 2.5rem 1.5rem; }
      .main::before { display: none; }
      .project { padding: 1.5rem; }
    }

    {{CUSTOM_CSS}}
  </style>
</head>
<body>
  <div class="page">

    <!-- ── Sidebar ── -->
    <aside class="sidebar">
      <div class="sidebar__name">{{NAME}}</div>
      <div class="sidebar__rule"></div>
      <div class="sidebar__role">{{TITLE}}</div>
      <div class="sidebar__bio">{{BIO}}</div>

      <div class="sidebar-section">
        <div class="sidebar-section__label">Expertise</div>
        <div class="skills">{{SKILLS}}</div>
      </div>

      <div class="sidebar-section">
        <div class="sidebar-section__label">Connect</div>
        <div class="social">{{SOCIAL}}</div>
      </div>
    </aside>

    <!-- ── Main ── -->
    <main class="main" data-initial="P">
      <div class="main-section">
        <div class="main-section__title">Selected Work</div>
        <div class="main-section__subtitle">Projects &amp; Case Studies</div>
        {{PROJECTS}}
      </div>
    </main>

  </div>

  <script>
    // Set watermark initial from name
    const name = document.querySelector('.sidebar__name');
    const main  = document.querySelector('.main');
    if (name && main) {
      main.setAttribute('data-initial', name.textContent.trim().charAt(0).toUpperCase());
    }

    // Staggered scroll reveal for projects and skills
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          entry.target.style.animationDelay = (i * 0.1) + 's';
          entry.target.classList.add('fade-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    document.querySelectorAll('.project, .skill').forEach(el => {
      el.style.opacity = '0';
      io.observe(el);
    });

    // Add project numbering
    document.querySelectorAll('.project').forEach((el, i) => {
      const num = document.createElement('div');
      num.className = 'project-num';
      num.textContent = '0' + (i + 1);
      const header = el.querySelector('.project__header') || el;
      header.appendChild(num);
    });
  </script>
</body>
</html>`;
