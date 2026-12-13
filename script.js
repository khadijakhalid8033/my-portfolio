/* =========================================================
   Khadija Khalid — Portfolio site.js
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  setYear();
  initTheme();
  initMobileNav();
  initTyping();
  initAOS();
  initParticles();
  renderCertificates();
  renderAwards();
  renderGallery();
  renderVideos();
  initLightbox();
});

/* ---------- Footer year ---------- */
function setYear(){
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
}

/* ---------- Theme toggle (dark "espresso" <-> light "parchment") ---------- */
function initTheme(){
  const root = document.documentElement;
  const btn = document.getElementById('theme-toggle');
  const icon = btn ? btn.querySelector('i') : null;
  const saved = localStorage.getItem('kk-theme');

  if (saved === 'light') {
    root.setAttribute('data-theme', 'light');
    if (icon) { icon.classList.remove('fa-moon'); icon.classList.add('fa-sun'); }
  }

  if (btn){
    btn.addEventListener('click', () => {
      const isLight = root.getAttribute('data-theme') === 'light';
      if (isLight){
        root.removeAttribute('data-theme');
        localStorage.setItem('kk-theme', 'dark');
        if (icon){ icon.classList.remove('fa-sun'); icon.classList.add('fa-moon'); }
      } else {
        root.setAttribute('data-theme', 'light');
        localStorage.setItem('kk-theme', 'light');
        if (icon){ icon.classList.remove('fa-moon'); icon.classList.add('fa-sun'); }
      }
    });
  }
}

/* ---------- Mobile nav ---------- */
function initMobileNav(){
  const toggle = document.getElementById('nav-toggle');
  const links = document.getElementById('nav-links');
  if (!toggle || !links) return;
  toggle.addEventListener('click', () => {
    links.classList.toggle('open');
    const open = links.classList.contains('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    const icon = toggle.querySelector('i');
    if (icon){
      icon.classList.toggle('fa-bars', !open);
      icon.classList.toggle('fa-xmark', open);
    }
  });
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => links.classList.remove('open'));
  });
}

/* ---------- Typing effect on home page ---------- */
function initTyping(){
  const el = document.getElementById('typing');
  if (!el) return;

  const phrases = [
    'building machine learning models.',
    'training computer vision pipelines.',
    'shipping full-stack web apps.',
    'mentoring the next generation of AI builders.'
  ];

  let phraseIndex = 0, charIndex = 0, deleting = false;

  function tick(){
    const current = phrases[phraseIndex];
    el.textContent = deleting
      ? current.substring(0, charIndex--)
      : current.substring(0, charIndex++);

    let delay = deleting ? 35 : 55;

    if (!deleting && charIndex === current.length + 1){
      deleting = true;
      delay = 1400;
    } else if (deleting && charIndex === -1){
      deleting = false;
      charIndex = 0;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 300;
    }
    setTimeout(tick, delay);
  }
  tick();
}

/* ---------- AOS (scroll animations) ---------- */
function initAOS(){
  if (window.AOS){
    AOS.init({ duration: 700, easing: 'ease-out-cubic', once: true, offset: 40 });
  }
}

/* ---------- Particles background (home page only) ---------- */
function initParticles(){
  const target = document.getElementById('particles-js');
  if (!target || !window.particlesJS) return;

  particlesJS('particles-js', {
    particles: {
      number: { value: 46, density: { enable: true, value_area: 900 } },
      color: { value: ['#BE7E3F', '#E3AA6C', '#8C5E33'] },
      shape: { type: 'circle' },
      opacity: { value: 0.35, random: true },
      size: { value: 2.4, random: true },
      line_linked: {
        enable: true, distance: 130, color: '#BE7E3F', opacity: 0.15, width: 1
      },
      move: { enable: true, speed: 0.6, out_mode: 'out' }
    },
    interactivity: {
      detect_on: 'canvas',
      events: {
        onhover: { enable: true, mode: 'grab' },
        onclick: { enable: false },
        resize: true
      },
      modes: { grab: { distance: 140, line_linked: { opacity: 0.3 } } }
    },
    retina_detect: true
  });
}

/* =========================================================
   Certificates — edit CERTIFICATES to add / remove yours.
   type: 'image' -> shows a thumbnail (jpg/png/webp) stored in certificates/
   type: 'pdf'   -> shows a file card that opens the PDF, stored in certificates/
   type: 'url'   -> shows a file card that opens an external verification link
   src:  path to the file (image/pdf) or a full https:// link (url)
   name: label shown under the card
   issuer: optional, shown above the name
   ========================================================= */
const CERTIFICATES = [
  // -- Verified online (open external link) --
  { type: 'url', src: 'https://learn.saylor.org/admin/tool/certificate/index.php?code=6280966666KK', issuer: 'Saylor Academy', name: 'Artificial Intelligence' },
  { type: 'url', src: 'https://simpli-web.app.link/e/uZYzdw09ETb', issuer: 'Simplilearn', name: 'Machine Learning' },
  { type: 'url', src: 'https://simpli-web.app.link/e/43TjMhHaFTb', issuer: 'Simplilearn', name: 'AI / ML Project' },

  // -- Image certificates --
  { type: 'image', src: 'certificates/deep-learning-essentials-ibm.png', issuer: 'IBM', name: 'Deep Learning Essentials' },
  { type: 'image', src: 'certificates/ibm-certificate.png', issuer: 'IBM', name: 'IBM Certificate' },
  { type: 'image', src: 'certificates/cert-public-sectors.jpg', issuer: 'Commonwealth AI Academy', name: 'Public Sectors Leaders Program' },
  { type: 'image', src: 'certificates/cert-ai-youth.jpg', issuer: 'Commonwealth AI Academy', name: 'AI for Youth' },
  { type: 'image', src: 'certificates/cert-it-essentials-cisco.jpg', issuer: 'Cisco Networking Academy', name: 'IT Essentials' },

  // -- PDF certificates --
  { type: 'pdf', src: 'certificates/ai-ml-projects.pdf', name: 'AI/ML Projects' },
  { type: 'pdf', src: 'certificates/ai-for-youth.pdf', name: 'AI for Youth — Certificate of Completion' },
  { type: 'pdf', src: 'certificates/ai-institute-applied-technology.pdf', name: 'AI Institute of Applied Technology' },
  { type: 'pdf', src: 'certificates/ethics-in-the-age-of-generative-ai.pdf', name: 'Ethics in the Age of Generative AI' },
  { type: 'pdf', src: 'certificates/building-with-ai-saylor-academy.pdf', name: 'Building with AI — Saylor Academy' },
  { type: 'pdf', src: 'certificates/what-is-generative-ai.pdf', name: 'What Is Generative AI' },
  { type: 'pdf', src: 'certificates/chatbot-with-genai-udemy.pdf', name: 'Chatbot with GenAI — Udemy' },
  { type: 'pdf', src: 'certificates/demystifying-intel-devcloud.pdf', name: 'Demystifying Intel DevCloud & Other AI' },
  { type: 'pdf', src: 'certificates/genai-and-business-applications.pdf', name: 'GenAI and Business Applications' },
  { type: 'pdf', src: 'certificates/generative-ai-simplilearn.pdf', name: 'Generative AI — Simplilearn' },
  { type: 'pdf', src: 'certificates/introduction-to-ai.pdf', name: 'Introduction to AI' },
  { type: 'pdf', src: 'certificates/introduction-to-generative-ai.pdf', name: 'Introduction to Generative AI' },
  { type: 'pdf', src: 'certificates/introduction-to-responsible-ai.pdf', name: 'Introduction to Responsible AI' },
  { type: 'pdf', src: 'certificates/it-essentials-update.pdf', name: 'IT Essentials Update' },
  { type: 'pdf', src: 'certificates/khadija-khalid-cert-1.pdf', name: 'Certificate of Completion' },
  { type: 'pdf', src: 'certificates/khadija-khalid-cert-2.pdf', name: 'Certificate of Completion' }
];

/* =========================================================
   Awards & professional credentials — edit AWARDS to attach yours.
   Same format as CERTIFICATES: type 'image' | 'pdf' | 'url'.
   Drop the files into the awards/ folder, then match the file names below.
   ========================================================= */
const AWARDS = [
  { type: 'image', src: 'awards/best-student-project-2nd.jpg', issuer: 'Faculty of Engineering Exhibition Competition, ABU Zaria', name: 'Best Student Project — 2nd Position (Nov 2026)' },
  // Add more once you have the files in awards/, e.g.:
  // { type: 'image', src: 'awards/coren-registration.jpg', issuer: 'COREN', name: 'P.COREN Registration' },
  // { type: 'image', src: 'awards/nse-gmnse-membership.jpg', issuer: 'Nigerian Society of Engineers', name: 'GMNSE Membership' }
];

function renderAwards(){
  const grid = document.getElementById('award-grid');
  if (!grid) return;
  if (!AWARDS.length){ grid.remove(); return; }

  grid.innerHTML = AWARDS.map(a => {
    const label = a.issuer ? `${a.issuer} — ${a.name}` : a.name;
    const icon = a.type === 'pdf' ? 'fa-file-pdf' : (a.type === 'url' ? 'fa-arrow-up-right-from-square' : 'fa-award');
    const thumb = a.type === 'image'
      ? `<img src="${a.src}" alt="${label}" loading="lazy" onerror="this.replaceWith(Object.assign(document.createElement('i'),{className:'fa-solid fa-award fa-2x'}))">`
      : `<i class="fa-solid ${icon} fa-2x"></i>`;
    return `
      <a class="cert-card" href="${a.src}" target="_blank" rel="noopener">
        ${thumb}
        <span>${label}</span>
      </a>`;
  }).join('');
}

function renderCertificates(){
  const grid = document.getElementById('cert-grid');
  if (!grid) return;

  if (!CERTIFICATES.length){
    grid.innerHTML = '<p class="cert-empty">No certificates added yet — list them in the CERTIFICATES array at the top of script.js.</p>';
    return;
  }

  grid.innerHTML = CERTIFICATES.map(cert => {
    const label = cert.issuer ? `${cert.issuer} — ${cert.name}` : cert.name;

    if (cert.type === 'image'){
      return `
        <a class="cert-card" href="${cert.src}" target="_blank" rel="noopener">
          <img src="${cert.src}" alt="${label}" loading="lazy">
          <span>${label}</span>
        </a>`;
    }
    if (cert.type === 'url'){
      return `
        <a class="cert-card" href="${cert.src}" target="_blank" rel="noopener">
          <i class="fa-solid fa-arrow-up-right-from-square fa-2x"></i>
          <span>${label}</span>
        </a>`;
    }
    return `
      <a class="cert-card" href="${cert.src}" target="_blank" rel="noopener">
        <i class="fa-solid fa-file-pdf fa-2x"></i>
        <span>${label}</span>
      </a>`;
  }).join('');
}

/* =========================================================
   Gallery — competition / event photos.
   Edit GALLERY to add your own; each item opens full-size in a lightbox.
   ========================================================= */
const GALLERY = [
  { src: 'gallery/gallery1.jpg', caption: 'Huawei ICT Competition' },
  { src: 'gallery/gallery2.jpg', caption: "Kids' Bootcamp — CP2 Tech Hub" },
  { src: 'gallery/gallery3.jpg', caption: 'AI Mentorship Session — ABU Zaria' },
  { src: 'gallery/gallery4.jpg', caption: 'APWEN Platform Launch' },
  { src: 'gallery/gallery5.jpg', caption: 'Tech Workshop / Event' },
  { src: 'gallery/gallery6.jpg', caption: 'Recognition / Milestone' }
];

/* =========================================================
   Work videos — short clips of Khadija at work.
   Edit WORK_VIDEOS to add your own (place files in a "media" folder).
   ========================================================= */
const WORK_VIDEOS = [
  { src: 'media/video1.mp4', title: "Teaching at Kids' Bootcamp", desc: 'A glimpse into a hands-on coding session with young learners.' },
  { src: 'media/video2.mp4', title: 'AI Mentorship Session', desc: 'Guiding students through an AI/ML project at ABU Zaria.' },
  { src: 'media/video3.mp4', title: 'Huawei ICT Competition', desc: 'Competing on the global stage of the Huawei ICT Competition.' }
];

function renderGallery(){
  const grid = document.getElementById('gallery-grid');
  if (!grid) return;

  if (!GALLERY.length){
    grid.innerHTML = '<p class="cert-empty">No photos added yet — list them in the GALLERY array in script.js.</p>';
    return;
  }

  grid.innerHTML = GALLERY.map((item, i) => `
    <figure class="gallery-item" data-index="${i}">
      <img src="${item.src}" alt="${item.caption}" loading="lazy"
           onerror="this.closest('.gallery-item').classList.add('img-missing')">
      <span class="gallery-missing-label">Add ${item.src}</span>
      <figcaption>${item.caption}</figcaption>
    </figure>
  `).join('');

  grid.querySelectorAll('.gallery-item').forEach(el => {
    el.addEventListener('click', () => {
      const item = GALLERY[Number(el.dataset.index)];
      openLightbox(item.src, item.caption);
    });
  });
}

function renderVideos(){
  const grid = document.getElementById('video-grid');
  if (!grid) return;

  if (!WORK_VIDEOS.length){
    grid.innerHTML = '<p class="cert-empty">No videos added yet — list them in the WORK_VIDEOS array in script.js.</p>';
    return;
  }

  grid.innerHTML = WORK_VIDEOS.map(v => `
    <div class="video-card">
      <video controls preload="none">
        <source src="${v.src}" type="video/mp4">
        Your browser does not support the video tag.
      </video>
      <div class="video-meta">
        <div class="video-title">${v.title}</div>
        <div class="video-desc">${v.desc}</div>
      </div>
    </div>
  `).join('');
}

/* ---------- Lightbox for gallery photos ---------- */
function openLightbox(src, caption){
  const lb = document.getElementById('lightbox');
  if (!lb) return;
  document.getElementById('lightbox-img').src = src;
  document.getElementById('lightbox-caption').textContent = caption || '';
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLightbox(){
  const lb = document.getElementById('lightbox');
  if (!lb) return;
  lb.classList.remove('open');
  document.getElementById('lightbox-img').src = '';
  document.body.style.overflow = '';
}
function initLightbox(){
  const lb = document.getElementById('lightbox');
  if (!lb) return;
  lb.addEventListener('click', e => { if (e.target === lb) closeLightbox(); });
  const closeBtn = document.getElementById('lightbox-close');
  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });
}
