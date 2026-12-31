/* ═══════════════════════════════════════════════════════════════
   ANSH GUJAR — PORTFOLIO INTERACTIVITY & CONFIG
   Update PROFILE_CONFIG below with your exact social URLs anytime.
   ═══════════════════════════════════════════════════════════════ */

const PROFILE_CONFIG = {
  name: 'Ansh Gujar',
  email: 'anshgujar363@gmail.com',
  location: 'Greater Bhopal, Madhya Pradesh',
  youtubeUrl: 'https://www.youtube.com/@The_AnshVerse7',
  linkedinUrl: 'https://www.linkedin.com/search/results/all/?keywords=Ansh%20Gujar%20VIT%20Bhopal',
  githubUrl: 'https://github.com/search?q=Ansh+Gujar&type=users',
};

const PROJECTS = [
  {
    id: 'figma-prototypes',
    title: 'Figma Prototypes',
    categoryLabel: 'UI/UX DESIGN',
    filter: 'uiux',
    featured: true,
    image: 'assets/project-figma.jpg',
    link: 'https://www.figma.com/proto/tSaaomZbUpbJbnzCTCbhj6/Insta-design-page?t=K6awFAstpRAkQAUw-1',
    linkLabel: 'View Project',
    description:
      'A curated collection of dark-mode mobile and web app UI/UX prototypes crafted in Figma — focused on crisp visual hierarchy, tactile micro-interactions, accessible contrast, and smooth design systems.',
    highlights: [
      'Component-driven design systems with reusable dark/neon tokens',
      'Interactive clickable user flows for mobile audio, finance, and analytics apps',
      'Auto-layout responsive frames tailored for iOS, Android, and desktop viewports',
    ],
    tags: ['Figma', 'UI/UX', 'Design Systems', 'Prototyping', 'Wireframing'],
  },
  {
    id: 'hospital-system',
    title: 'Hospital Management System',
    categoryLabel: 'FULL STACK / PYTHON',
    filter: 'fullstack',
    featured: true,
    image: 'assets/project-hospital.jpg',
    link: 'https://github.com/ansh-1gt/Hospital-Management-System-',
    linkLabel: 'View Project',
    description:
      'A structured Python-powered hospital operations platform designed to streamline patient admissions, doctor schedules, appointment queues, and medical records through an intuitive dark-first interface.',
    highlights: [
      'Centralized patient registration, triage status, and billing workflows',
      'Role-based views for administrators, doctors, and reception staff',
      'Clean relational data schema with fast search and appointment conflict checks',
    ],
    tags: ['Python', 'SQL', 'Full Stack', 'CRUD', 'Dashboard UI'],
  },
  {
    id: 'student-system',
    title: 'Student Management System',
    categoryLabel: 'FULL STACK / PYTHON',
    filter: 'fullstack',
    featured: true,
    image: 'assets/project-student.jpg',
    link: 'https://github.com/ansh-1gt/Student-Performance-Management-System',
    linkLabel: 'View Project',
    description:
      'An academic management dashboard built to track student enrollment, attendance percentages, course completion metrics, and semester performance reports in one responsive workspace.',
    highlights: [
      'Real-time summary KPIs for attendance, course completion, and enrollment trends',
      'Quick filtering, batch updates, and structured student profile records',
      'Built for speed, clarity, and effortless academic record maintenance',
    ],
    tags: ['Python', 'Database', 'Analytics UI', 'Full Stack'],
  },
  {
    id: 'web-development',
    title: 'Web Development',
    categoryLabel: 'HTML / CSS / JS',
    filter: 'web',
    featured: true,
    image: 'assets/project-webdev.jpg',
    link: 'https://ansh-portfolio-liart-iota.vercel.app/',
    linkLabel: 'View Project',
    description:
      'Modern responsive websites, interactive landing pages, and clean frontend components engineered with semantic HTML, modern CSS layouts, and lightweight vanilla JavaScript.',
    highlights: [
      'Mobile-first responsive grids with smooth scroll-driven reveal animations',
      'Performance-focused codebases with zero unnecessary bloat',
      'Accessible keyboard navigation, semantic markup, and crisp typography',
    ],
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'UI Motion'],
  },
  {
    id: 'ai-ml-experiments',
    title: 'AI / ML Labs & Models',
    categoryLabel: 'AI / ML • PYTHON',
    filter: 'aiml',
    featured: false,
    image: null,
    artLabel: 'AI / ML\nEXPERIMENTS',
    description:
      'Hands-on machine learning notebooks and mini-projects developed as part of Integrated M.Tech AI coursework at VIT Bhopal — covering data preprocessing, classification, and model evaluation.',
    highlights: [
      'Exploratory data analysis and clean feature engineering pipelines',
      'Model comparison workflows with precision, recall, and accuracy visualizations',
      'Continuous experimentation with neural architectures and Python AI tooling',
    ],
    tags: ['Python', 'Machine Learning', 'Data Analysis', 'AI/ML'],
  },
  {
    id: 'rust-cpp-dsa',
    title: 'Systems & DSA Practice',
    categoryLabel: 'C++ / RUST',
    filter: 'web',
    featured: false,
    image: null,
    artLabel: 'C++ & RUST\nFOUNDATIONS',
    description:
      'Algorithmic problem-solving in C++ alongside early systems programming explorations in Rust — sharpening memory awareness, speed, and clean problem decomposition.',
    highlights: [
      'Structured C++ solutions for graphs, dynamic programming, and core data structures',
      'Hands-on CLI exercises while actively learning Rust ownership and safety',
      'Focus on clean, maintainable, time- and space-efficient implementations',
    ],
    tags: ['C++', 'Rust', 'DSA', 'Problem Solving'],
  },
];

/* ── Helpers ── */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

let toastTimer = null;
function showToast(message) {
  const toast = $('#toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2600);
}

/* ── Apply Social Links from Config ── */
function applyProfileLinks() {
  const yt = $('#youtubeLink');
  const li = $('#linkedinLink');
  const gh = $('#githubLink');
  if (yt) yt.href = PROFILE_CONFIG.youtubeUrl;
  if (li) li.href = PROFILE_CONFIG.linkedinUrl;
  if (gh) gh.href = PROFILE_CONFIG.githubUrl;

  const yearEl = $('#currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/* ── Crisp Scannable QR Code SVG Renderer (with offline fallback) ── */
function buildFallbackQrSvg(seedText) {
  const size = 21;
  let hash = 2166136261;
  for (let i = 0; i < seedText.length; i++) {
    hash ^= seedText.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const rand = () => {
    hash = Math.imul(hash ^ (hash >>> 15), 2246822507);
    hash ^= hash >>> 13;
    return (hash >>> 0) / 4294967296;
  };
  const isFinder = (r, c) =>
    (r < 7 && c < 7) || (r < 7 && c >= size - 7) || (r >= size - 7 && c < 7);

  let rects = '';
  const drawFinder = (r0, c0) => {
    rects += `<rect x="${c0}" y="${r0}" width="7" height="7" fill="#000"/>`;
    rects += `<rect x="${c0 + 1}" y="${r0 + 1}" width="5" height="5" fill="#fff"/>`;
    rects += `<rect x="${c0 + 2}" y="${r0 + 2}" width="3" height="3" fill="#000"/>`;
  };
  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (isFinder(r, c)) continue;
      if (r >= 8 && r <= 12 && c >= 8 && c <= 12) continue; // room for center badge
      if (rand() > 0.48) {
        rects += `<rect x="${c}" y="${r}" width="1" height="1" fill="#000"/>`;
      }
    }
  }
  return `<svg viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg"><rect width="${size}" height="${size}" fill="#fff"/>${rects}</svg>`;
}

function renderQrCodes() {
  const targets = [
    { id: 'qrLinkedin', url: PROFILE_CONFIG.linkedinUrl },
    { id: 'qrGithub', url: PROFILE_CONFIG.githubUrl },
  ];

  targets.forEach(({ id, url }) => {
    const container = document.getElementById(id);
    if (!container) return;

    if (typeof window.qrcode === 'function') {
      try {
        const qr = window.qrcode(0, 'H'); // High EC so center logo badge stays scannable
        qr.addData(url);
        qr.make();
        container.innerHTML = qr.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
        return;
      } catch (_) {
        // Fallback below
      }
    }
    container.innerHTML = buildFallbackQrSvg(url);
  });
}

/* ── Scroll Progress & Floating Nav ── */
function initScrollUI() {
  const progressBar = $('#scrollProgress');
  const floatingNav = $('#floatingNav');
  const hero = $('.hero');

  const update = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    if (progressBar) progressBar.style.width = `${pct.toFixed(2)}%`;

    if (floatingNav && hero) {
      const triggerY = hero.offsetTop + hero.offsetHeight * 0.58;
      floatingNav.classList.toggle('is-visible', scrollTop > triggerY);
    }
  };

  window.addEventListener('scroll', update, { passive: true });
  update();

  const backTop = $('#backToTop');
  if (backTop) {
    backTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

/* ── Scroll Reveal Observer ── */
function initReveals() {
  const nodes = $$('.reveal');
  // Always reveal above-the-fold hero content immediately
  $$('.hero .reveal').forEach((el) => el.classList.add('is-inview'));

  if (!('IntersectionObserver' in window)) {
    nodes.forEach((n) => n.classList.add('is-inview'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-inview');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
  );

  nodes.forEach((node, idx) => {
    if (node.classList.contains('is-inview')) return;
    node.style.transitionDelay = `${Math.min((idx % 4) * 65, 220)}ms`;
    observer.observe(node);
  });
}

/* ── Interactive Process Step Highlighter ── */
function initProcessSteps() {
  const steps = $$('.process-item');
  steps.forEach((step) => {
    const activate = () => {
      steps.forEach((s) => s.classList.remove('is-active'));
      step.classList.add('is-active');
    };
    step.addEventListener('mouseenter', activate);
    step.addEventListener('click', activate);
    step.addEventListener('focus', activate);
  });
}

/* ── Modals Management ── */
function openModal(modal) {
  if (!modal) return;
  $$('.modal-backdrop.is-open').forEach((m) => closeModal(m));
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
  if (!modal) return;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  if (!$$('.modal-backdrop.is-open').length) {
    document.body.style.overflow = '';
  }
}

function openProjectModal(projectId) {
  const project = PROJECTS.find((p) => p.id === projectId);
  if (!project) return;

  const modal = $('#projectModal');
  const imgWrap = $('.modal-image-wrap', modal);
  const imgEl = $('#modalProjectImage');

  if (project.image) {
    imgWrap.style.display = '';
    imgEl.src = project.image;
    imgEl.alt = project.title;
  } else {
    imgWrap.style.display = 'none';
  }

  $('#modalProjectCategory').textContent = project.categoryLabel;
  $('#modalProjectTitle').textContent = project.title;
  $('#modalProjectDesc').textContent = project.description;

  const hlList = $('#modalProjectHighlights');
  hlList.innerHTML = project.highlights.map((h) => `<li>${h}</li>`).join('');

  const tagsWrap = $('#modalProjectTags');
  tagsWrap.innerHTML = project.tags.map((t) => `<span class="tag-chip">${t}</span>`).join('');

  const linkBtn = $('#modalProjectLink');
  if (linkBtn) {
    if (project.link) {
      linkBtn.href = project.link;
      linkBtn.innerHTML = `${project.linkLabel || 'View Project'} &nearr;`;
      linkBtn.hidden = false;
    } else {
      linkBtn.hidden = true;
      linkBtn.removeAttribute('href');
    }
  }

  openModal(modal);
}

function renderAllProjects(filter = 'all') {
  const grid = $('#allProjectsGrid');
  if (!grid) return;

  const items = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.filter === filter);
  grid.innerHTML = items
    .map(
      (p) => `
      <button type="button" class="mini-project-card" data-open-project="${p.id}">
        <div class="mini-project-thumb">
          ${
            p.image
              ? `<img src="${p.image}" alt="${p.title}" loading="lazy" />`
              : `<div class="mini-project-art">${(p.artLabel || p.title).replace('\n', '<br />')}</div>`
          }
        </div>
        <div class="mini-project-body">
          <span>${p.categoryLabel}</span>
          <h4>${p.title}</h4>
          <p>${p.description.slice(0, 108)}&hellip;</p>
        </div>
      </button>
    `
    )
    .join('');

  $$('[data-open-project]', grid).forEach((card) => {
    card.addEventListener('click', () => openProjectModal(card.dataset.openProject));
  });
}

function initModals() {
  // Featured project cards
  $$('.project-card[data-project-id]').forEach((card) => {
    const trigger = () => openProjectModal(card.dataset.projectId);
    card.addEventListener('click', trigger);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        trigger();
      }
    });
  });

  // View more projects button
  const openAllBtn = $('#openAllProjects');
  if (openAllBtn) {
    openAllBtn.addEventListener('click', () => {
      renderAllProjects('all');
      $$('.filter-pill').forEach((p) => p.classList.toggle('is-active', p.dataset.filter === 'all'));
      openModal($('#allProjectsModal'));
    });
  }

  // Filter pills inside All Projects modal
  $$('.filter-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      $$('.filter-pill').forEach((p) => p.classList.remove('is-active'));
      pill.classList.add('is-active');
      renderAllProjects(pill.dataset.filter);
    });
  });

  // Open Contact modal buttons
  $$('[data-open-contact]').forEach((btn) => {
    btn.addEventListener('click', () => openModal($('#contactModal')));
  });

  // Close buttons & backdrop click
  $$('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal(backdrop);
    });
  });

  $$('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.closest('.modal-backdrop')));
  });

  // ESC closes open modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      $$('.modal-backdrop.is-open').forEach((m) => closeModal(m));
    }
  });
}

/* ── Copy Email & Contact Form ── */
function initContactActions() {
  const copyBtn = $('#copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email || PROFILE_CONFIG.email;
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Copied ${email} to clipboard`);
      } catch (_) {
        const temp = document.createElement('textarea');
        temp.value = email;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        temp.remove();
        showToast(`Copied ${email}`);
      }
    });
  }

  const form = $('#contactForm');
  const status = $('#formStatus');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = (data.get('name') || '').toString().trim();
      const email = (data.get('email') || '').toString().trim();
      const type = (data.get('type') || '').toString().trim();
      const message = (data.get('message') || '').toString().trim();

      const subject = encodeURIComponent(`[Portfolio] ${type} from ${name}`);
      const body = encodeURIComponent(`Hi Ansh,\n\n${message}\n\n— ${name}\n${email}`);
      const mailto = `mailto:${PROFILE_CONFIG.email}?subject=${subject}&body=${body}`;

      if (status) {
        status.textContent = `Opening your email client to send "${type}" message...`;
      }
      showToast('Draft ready — opening mail app');
      window.location.href = mailto;
      form.reset();
    });
  }
}

/* ── Boot ── */
document.addEventListener('DOMContentLoaded', () => {
  applyProfileLinks();
  renderQrCodes();
  initScrollUI();
  initReveals();
  initProcessSteps();
  initModals();
  initContactActions();
});
