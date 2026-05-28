/* =============================================
   PORTFOLIO JS — Bazil-Inspired Edition
   ============================================= */

// ── Custom Cursor ─────────────────────────────
const cursor    = document.getElementById('cursor');
const cursorDot = document.getElementById('cursorDot');
let mx = -100, my = -100, cx = -100, cy = -100;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursorDot.style.left = mx + 'px';
  cursorDot.style.top  = my + 'px';
});

(function animateCursor() {
  cx += (mx - cx) * 0.12;
  cy += (my - cy) * 0.12;
  cursor.style.left = cx + 'px';
  cursor.style.top  = cy + 'px';
  requestAnimationFrame(animateCursor);
})();

document.querySelectorAll('a, button, .pill, .work-card, .tool-chip, .brick').forEach(el => {
  el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
});

// ── Theme ─────────────────────────────────────
const html  = document.documentElement;
const tBtn  = document.getElementById('themeToggle');
const saved = localStorage.getItem('pf-theme-3') || 'light';
html.setAttribute('data-theme', saved);

tBtn.addEventListener('click', () => {
  const next = html.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  html.setAttribute('data-theme', next);
  localStorage.setItem('pf-theme-3', next);
});

// ── Navbar ────────────────────────────────────
const navbar  = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nl');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(l => {
        l.classList.toggle('active', l.getAttribute('href') === `#${e.target.id}`);
      });
    }
  });
}, { rootMargin: '-50% 0px -50% 0px' }).observe(...sections) || sections.forEach(s => {
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${s.id}`));
  }, { rootMargin: '-50% 0px -50% 0px' }).observe(s);
});

// ── Mobile Menu ───────────────────────────────
const burger  = document.getElementById('burger');
const mobNav  = document.getElementById('mobNav');

burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  mobNav.classList.toggle('open');
  document.body.style.overflow = mobNav.classList.contains('open') ? 'hidden' : '';
});
document.querySelectorAll('.mob-nl').forEach(l => l.addEventListener('click', () => {
  burger.classList.remove('open');
  mobNav.classList.remove('open');
  document.body.style.overflow = '';
}));

// ── Reveal on scroll ──────────────────────────
const revEls = document.querySelectorAll('.reveal');
new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      // stagger siblings
      const group = [...e.target.parentElement.querySelectorAll('.reveal:not(.visible)')];
      const i = group.indexOf(e.target);
      setTimeout(() => e.target.classList.add('visible'), Math.min(i * 80, 320));
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }).observe(...revEls) || revEls.forEach(el => {
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) {
      const group = [...el.parentElement.querySelectorAll('.reveal:not(.visible)')];
      const i = group.indexOf(el);
      setTimeout(() => el.classList.add('visible'), Math.min(i * 80, 320));
    }
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }).observe(el);
});

// ── Skill bars ────────────────────────────────
document.querySelectorAll('.sk-fill[data-w]').forEach(el => {
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) setTimeout(() => { el.style.width = el.dataset.w + '%'; }, 200);
  }, { threshold: 0.3 }).observe(el);
});

// ── Project filter ────────────────────────────
document.querySelectorAll('.pill').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.pill').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    document.querySelectorAll('.work-card').forEach(c => {
      const show = f === 'all' || c.dataset.cat === f;
      c.style.display = show ? '' : 'none';
      if (show) { c.style.opacity = '0'; setTimeout(() => { c.style.transition = 'opacity 0.4s'; c.style.opacity = '1'; }, 10); }
    });
  });
});

// ── Contact form ──────────────────────────────
const form   = document.getElementById('contactForm');
const formOk = document.getElementById('formOk');
form.addEventListener('submit', e => {
  e.preventDefault();
  const btn = form.querySelector('.send-btn');
  btn.textContent = 'Sending...';
  btn.style.opacity = '0.6';
  btn.disabled = true;
  setTimeout(() => {
    formOk.classList.add('show');
    form.reset();
    btn.textContent = 'Send Message →';
    btn.style.opacity = '1';
    btn.disabled = false;
    setTimeout(() => formOk.classList.remove('show'), 4000);
  }, 1400);
});

// ── Add Project Modal ─────────────────────────
const overlay    = document.getElementById('modalOverlay');
const openBtn    = document.getElementById('openModal');
const closeBtn   = document.getElementById('closeModal');
const cancelBtn  = document.getElementById('cancelModal');
const saveBtn    = document.getElementById('saveProject');
const grid       = document.getElementById('workGrid');

const openModal  = () => { overlay.classList.add('open'); document.body.style.overflow = 'hidden'; };
const closeModal = () => { overlay.classList.remove('open'); document.body.style.overflow = ''; };

openBtn.addEventListener('click', openModal);
closeBtn.addEventListener('click', closeModal);
cancelBtn.addEventListener('click', closeModal);
overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

const catColors = { ux: '', ui: 'pink', product: 'blue' };
const catLabels = { ux: 'UX Design', ui: 'UI Design', product: 'Product' };
const placeholderBgs = {
  ux:      'linear-gradient(135deg,#f8f0ff,#e8d5ff)',
  ui:      'linear-gradient(135deg,#fff0f5,#ffd5e5)',
  product: 'linear-gradient(135deg,#f0f8ff,#d5eeff)'
};

let projCount = grid.querySelectorAll('.work-card').length;

saveBtn.addEventListener('click', () => {
  const title = document.getElementById('newTitle').value.trim();
  if (!title) {
    const inp = document.getElementById('newTitle');
    inp.style.borderColor = '#e91e8c';
    inp.focus();
    return;
  }

  projCount++;
  const cat    = document.getElementById('newCat').value;
  const desc   = document.getElementById('newDesc').value.trim();
  const live   = document.getElementById('newLive').value.trim();
  const proto  = document.getElementById('newProto').value.trim();
  const stack  = document.getElementById('newStack').value.split(',').map(s => s.trim()).filter(Boolean);
  const year   = document.getElementById('newYear').value || new Date().getFullYear();

  const article = document.createElement('article');
  article.className = 'work-card';
  article.dataset.cat = cat;
  article.style.opacity = '0';
  article.style.transform = 'translateY(20px)';

  article.innerHTML = `
    <div class="wc-img">
      <div class="wc-placeholder" style="background:${placeholderBgs[cat]}">
        <svg viewBox="0 0 80 60" fill="none">
          <rect x="10" y="10" width="60" height="40" rx="8" stroke="#e91e8c" stroke-width="1.5"/>
          <rect x="20" y="20" width="40" height="6" rx="3" fill="#e91e8c" opacity=".3"/>
          <rect x="20" y="32" width="25" height="4" rx="2" fill="#e91e8c" opacity=".2"/>
        </svg>
      </div>
      <div class="wc-hover">
        ${live  ? `<a href="${live}"  target="_blank" class="wc-btn">View Case ↗</a>` : ''}
        ${proto ? `<a href="${proto}" target="_blank" class="wc-btn outline">Prototype ↗</a>` : ''}
        ${!live && !proto ? '<span class="wc-btn outline" style="opacity:.5;pointer-events:none">No links yet</span>' : ''}
      </div>
    </div>
    <div class="wc-body">
      <div class="wc-meta">
        <span class="wc-tag ${catColors[cat]}">${catLabels[cat]}</span>
        <span class="wc-yr">${year}</span>
      </div>
      <h3 class="wc-title">${title}</h3>
      <p class="wc-desc">${desc || 'No description provided.'}</p>
      <div class="wc-tools">${stack.map(s => `<span>${s}</span>`).join('')}</div>
    </div>
  `;

  // respect active filter
  const activeFilter = document.querySelector('.pill.active')?.dataset.filter || 'all';
  if (activeFilter !== 'all' && activeFilter !== cat) article.style.display = 'none';

  grid.appendChild(article);

  requestAnimationFrame(() => {
    article.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    article.style.opacity = '1';
    article.style.transform = 'translateY(0)';
  });

  // Add cursor hover effect
  article.addEventListener('mouseenter', () => cursor.classList.add('hover'));
  article.addEventListener('mouseleave', () => cursor.classList.remove('hover'));

  ['newTitle','newDesc','newLive','newProto','newStack'].forEach(id => document.getElementById(id).value = '');
  document.getElementById('newYear').value = new Date().getFullYear();

  closeModal();
  showToast('Project added ✓');
});

// ── CV Download ──────────────────────────────
['downloadCV', 'dlCV2'].forEach(id => {
  document.getElementById(id)?.addEventListener('click', () => showToast('CV download started ↓'));
});

// ── Toast ─────────────────────────────────────
function showToast(msg) {
  document.querySelector('.pf-toast')?.remove();
  const t = document.createElement('div');
  t.className = 'pf-toast';
  t.textContent = msg;
  t.style.cssText = `
    position:fixed; bottom:28px; left:50%;
    transform:translateX(-50%) translateY(60px);
    background:var(--text); color:var(--bg);
    font-family:'Cabinet Grotesk',sans-serif;
    font-size:.85rem; font-weight:700;
    padding:12px 24px; border-radius:100px;
    z-index:9998; pointer-events:none;
    transition:transform .4s cubic-bezier(.34,1.56,.64,1);
    white-space:nowrap;
  `;
  document.body.appendChild(t);
  requestAnimationFrame(() => t.style.transform = 'translateX(-50%) translateY(0)');
  setTimeout(() => {
    t.style.transform = 'translateX(-50%) translateY(60px)';
    setTimeout(() => t.remove(), 400);
  }, 2600);
}

// ── Smooth scroll ─────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const href = a.getAttribute('href');
    if (href === '#') return;
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - 72, behavior: 'smooth' });
  });
});

console.log('%c Priya Portfolio — Bazil Style ', 'background:#e91e8c;color:#fff;font-size:13px;padding:6px 14px;border-radius:4px;font-family:monospace;');

/* ── Page-exit transition for project links ── */
(function() {
  // Inject a pink cover div for exit animation
  const cover = document.createElement('div');
  cover.id = 'exitCover';
  cover.style.cssText = `
    position:fixed; inset:0; z-index:2000;
    background:var(--pink,#e91e8c);
    transform:scaleX(0); transform-origin:left;
    transition:transform .55s cubic-bezier(0.77,0,0.175,1);
    pointer-events:none;
  `;
  document.body.appendChild(cover);

  document.querySelectorAll('a[href^="project.html"]').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const href = this.href;
      cover.style.pointerEvents = 'all';
      cover.style.transform = 'scaleX(1)';
      setTimeout(() => { window.location.href = href; }, 560);
    });
  });
})();