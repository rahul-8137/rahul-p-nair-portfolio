// Mobile menu
const menuBtn = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');
function setMenu(open) {
  navMenu.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
menuBtn.addEventListener('click', () => setMenu(!navMenu.classList.contains('open')));
navMenu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && navMenu.classList.contains('open')) {
    setMenu(false);
    menuBtn.focus();
  }
});

// Scroll progress line & active nav link
const scrollBar = document.getElementById('scroll-bar');
const navLinks = Array.from(navMenu.querySelectorAll('a'));
const sections = navLinks.map((a) => document.querySelector(a.getAttribute('href')));
let ticking = false;
function updateScroll() {
  ticking = false;
  const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  scrollBar.style.transform = `scaleX(${Math.min(1, Math.max(0, window.scrollY / max))})`;
  const mark = window.innerHeight * 0.32;
  let active = -1;
  sections.forEach((sec, i) => {
    if (sec && sec.getBoundingClientRect().top <= mark) active = i;
  });
  navLinks.forEach((link, i) => {
    if (i === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', () => {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(updateScroll);
  }
}, { passive: true });
updateScroll();

// Real Brand Logos (all 24 client logos)
const BRANDS = [
  { name: 'Aquaguard', img: './assets/brands/aquaguard.webp', bg: 'bg-white' },
  { name: 'Dhathri Ayurveda', img: './assets/brands/dhathri.webp', bg: 'bg-white' },
  { name: 'Lakza Gold & Diamonds', img: './assets/brands/lakza.webp', bg: 'bg-burgundy' },
  { name: 'Marine World', img: './assets/brands/marine-world.webp', bg: 'bg-indigo' },
  { name: 'Ocular Optics', img: './assets/brands/ocular.webp', bg: 'bg-white' },
  { name: 'Al Telal', img: './assets/brands/telal.webp', bg: 'bg-white' },
  { name: 'Hermanos Burgers', img: './assets/brands/hermanos.jpg', bg: 'bg-white' },
  { name: 'HiKitty UK', img: './assets/brands/hikitty.jpg', bg: 'bg-white' },
  { name: 'Ekaa Design Collective', img: './assets/brands/ekaa.jpg', bg: 'bg-ekaa' },
  { name: 'Akam Mental Health', img: './assets/brands/akam.jpg', bg: 'bg-white' },
  { name: 'THiNC Institute', img: './assets/brands/thinc.jpg', bg: 'bg-thinc' },
  { name: 'Exceedios', img: './assets/brands/exceedios.png', bg: 'bg-exceedios' },
  { name: 'Techtau', img: './assets/brands/techtau.png', bg: 'bg-white' },
  { name: 'Global Service Solutions', img: './assets/brands/gss.jpg', bg: 'bg-white' },
  { name: 'Alwakas Fiberglass', img: './assets/brands/alwakas.jpg', bg: 'bg-white' },
  { name: 'Uni Ark Study Abroad', img: './assets/brands/uniark.jpg', bg: 'bg-white' },
  { name: 'Bookworks', img: './assets/brands/bookworks.png', bg: 'bg-white' },
  { name: 'Evergreen Power', img: './assets/brands/evergreen.png', bg: 'bg-black' },
  { name: 'Borrow & Lend', img: './assets/brands/borrow-lend.jpg', bg: 'bg-white' },
  { name: 'Arcadea Builders', img: './assets/brands/arcadea.jpg', bg: 'bg-white' },
  { name: 'Juan Co', img: './assets/brands/juanco.png', bg: 'bg-white' },
  { name: 'Mattancherry Kitchen', img: './assets/brands/mattancherry-kitchen.png', bg: 'bg-white' },
  { name: 'Intellectra Tech', img: './assets/brands/intellectra-tech.jpg', bg: 'bg-intellectra' },
  { name: 'Work & Connect TVM', img: './assets/brands/work-connect-tvm.jpg', bg: 'bg-workconnect' }
];

function brandTileHtml(b) {
  if (b.img) {
    return `<div class="logo-box ${b.bg}" title="${b.name}"><img src="${b.img}" loading="lazy" alt="${b.name}"></div>`;
  }
  return `<div class="logo-box logo-text-tile" title="${b.name}">${b.name}</div>`;
}

// Fill homepage scrolling logo marquee with all 24 real logos (duplicated for seamless loop; duplicate hidden in reduced-motion)
const logoTrack = document.getElementById('brand-marquee-track');
if (logoTrack) {
  const realLogos = BRANDS.filter((b) => b.img);
  const markup = realLogos.map(brandTileHtml).join('');
  logoTrack.innerHTML = `<div class="logo-set">${markup}</div><div class="logo-set marquee-dup" aria-hidden="true">${markup}</div>`;
}

// Reels data
const REEL_ORDER = [
  'DePWMUpO_wt', 'DgsK0cCpAB5', 'DeziujJzwjq', 'DfCU_M0k5uQ', 'DfKUoldgVk3',
  'De9fLg_PfLe', 'DgADwrlTaUa', 'DdbPwcVsrnJ', 'DgACPIyTqxR', 'De_yTtCBB9D'
];

const REELS = {
  DePWMUpO_wt: {
    brand: 'Hermanos Burgers',
    meta: '@hermanosburgers.qa · Oct 2026 · 1.9K likes',
    title: 'Qatar, we’re coming back',
    thumb: './assets/reels/DePWMUpO_wt.jpg',
    url: 'https://www.instagram.com/reel/DePWMUpO_wt/',
    note: 'A short teaser reel letting Doha food lovers know Hermanos is opening for good after the food festival.',
    caption: 'Qatar, we’ve met before. 🇶🇦🍔\n\nJanuary 2026. Hermanos landed at the Qatar International Food Festival.\n\nNow we’re getting ready for something permanent.\n\nBorn in Malta. Coming to Doha.\nWho’s ready for the first bite? 👀🔥'
  },
  DgsK0cCpAB5: {
    brand: 'Work & Connect TVM',
    meta: '@therahulpradeep · Dec 2026 · 1.7K likes · 386 comments',
    title: 'Started a hangout group in Trivandrum',
    thumb: './assets/reels/DgsK0cCpAB5.jpg',
    url: 'https://www.instagram.com/reel/DgsK0cCpAB5/',
    note: 'A quick POV clip inviting freelancers and founders in TVM to work, talk, and play board games. People commented “TVM” to join.',
    caption: 'Trivandrum peeps\n\nAre you looking for a like-minded community where you can chill, hang out AND get some work done? 😳\n\nBasically, work, yap, connect and repeat.\n\nComment “TVM” and we’ll get you in! 😋✨'
  },
  DeziujJzwjq: {
    brand: 'Hermanos Burgers',
    meta: '@hermanosburgers.qa · Oct 2026 · 189 likes',
    title: 'Before the First Bite (Ep. 2)',
    thumb: './assets/reels/DeziujJzwjq.jpg',
    url: 'https://www.instagram.com/reel/DeziujJzwjq/',
    note: 'Part 2 of a short story series about why Hermanos cares about the burger taste, packaging, and vibe.',
    caption: 'Qatar, we’re bringing our own character to the table. 🇶🇦🍔\n\nIn Episode 02 of “Before the First Bite”, I share the ambition behind Hermanos.\n\nFrom Malta to Qatar, our story continues. 🇲🇹✈️🇶🇦'
  },
  DfCU_M0k5uQ: {
    brand: 'Marine World',
    meta: '@marineworld_public_aquarium · Oct 2026 · 161 likes',
    title: 'Kids & family day at Marine World',
    thumb: './assets/reels/DfCU_M0k5uQ.jpg',
    url: 'https://www.instagram.com/reel/DfCU_M0k5uQ/',
    note: 'A fun family clip showing school kids and the fish feeding area at Chavakad, Thrissur.',
    caption: 'Tiny smiles, curious minds and fascinating marine life, there’s something magical for everyone at Marine World! 🐟\n\n📍 Chavakad, Thrissur, India'
  },
  DfKUoldgVk3: {
    brand: 'Mattancherry Kitchen',
    meta: '@mattancherrykitchen · Oct 2026 · 134 likes · 34 comments',
    title: 'New Kochi spot, same Mattancherry taste',
    thumb: './assets/reels/DfKUoldgVk3.jpg',
    url: 'https://www.instagram.com/reel/DfKUoldgVk3',
    note: 'Shot right in the kitchen to tell regular customers the food tastes just as good at the new Kadavanthra place.',
    caption: 'സ്ഥലം മാറി, പക്ഷെ ആ തനി മട്ടാഞ്ചേരി രുചിക്ക് ഒരു മാറ്റവുമില്ല! ❤️\n\nപുതിയ ലൊക്കേഷനിൽ, പുതിയ തുടക്കവുമായി മട്ടാഞ്ചേരി കിച്ചൺ ഇനി കടവന്ത്രയിൽ! 😋\n\n📍 Mattancherry Kitchen, Kadavanthra'
  },
  De9fLg_PfLe: {
    brand: 'Mattancherry Kitchen',
    meta: '@y_but_why × @mattancherrykitchen · Oct 2026 · 121 likes · 50 comments',
    title: 'Mattancherry in Kadavanthra?!',
    thumb: './assets/reels/De9fLg_PfLe.jpg',
    url: 'https://www.instagram.com/reel/De9fLg_PfLe/',
    note: 'A collab food reel announcing the Kadavanthra opening with biryani right up front.',
    caption: 'Mattancherry in Kadavanthra?! 👀\n\nWe dropped by Mattancherry Kitchen to see what’s cooking. And yes, there’s biryani involved. 👀'
  },
  DgADwrlTaUa: {
    brand: 'Marine World',
    meta: '@marineworld_public_aquarium · Nov 2026 · 102 likes',
    title: 'Malayalam walkthrough reel',
    thumb: './assets/reels/DgADwrlTaUa.jpg',
    url: 'https://www.instagram.com/reel/DgADwrlTaUa/',
    note: 'A short Malayalam video talking to local families about visiting the aquarium.',
    caption: 'കടലിനടിയിലെ അത്ഭുതങ്ങൾ ഇനി നേരിൽ കാണാം! 🐠🌊\n📍 Chavakad, Thrissur, India'
  },
  DdbPwcVsrnJ: {
    brand: 'Intellectra Tech',
    meta: '@intellectra_tech · Sep 2026 · 95 likes',
    title: 'We’re hiring a Performance Marketer',
    thumb: './assets/reels/DdbPwcVsrnJ.jpg',
    url: 'https://www.instagram.com/p/DdbPwcVsrnJ',
    note: 'A quick talking-to-camera video instead of a boring job poster.',
    caption: 'We’re Hiring: Performance Marketer!\n\nAre you into digital ads, testing campaigns, and real results? Come join our team.'
  },
  DgACPIyTqxR: {
    brand: 'Marine World',
    meta: '@marineworld_public_aquarium · Nov 2026 · 88 likes',
    title: 'India’s biggest public aquarium',
    thumb: './assets/reels/DgACPIyTqxR.jpg',
    url: 'https://www.instagram.com/reel/DgACPIyTqxR',
    note: 'Opens with a simple fact most people don’t know: India’s biggest public aquarium is right in Kerala.',
    caption: 'Dive into an Ocean of Wonders at Marine World! 🐠\nSharks, stingrays, and family fun in Chavakad, Thrissur.'
  },
  De_yTtCBB9D: {
    brand: 'Techtau',
    meta: '@techtautraining · Oct 2026 · 13 likes',
    title: 'Hiring Riggers for GCC jobs',
    thumb: './assets/reels/De_yTtCBB9D.jpg',
    url: 'https://www.instagram.com/reel/De_yTtCBB9D',
    note: 'A simple video telling skilled riggers about training and Gulf job openings.',
    caption: 'HIRING RIGGERS – GCC OPPORTUNITIES! 🌍\nTraining and overseas career support. Call TechTau to apply.'
  }
};

// Filter chips
const chips = document.querySelectorAll('.chip');
const items = Array.from(document.querySelectorAll('.reel-item'));
chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    const f = chip.dataset.filter;
    chips.forEach((c) => {
      const on = c === chip;
      c.classList.toggle('active', on);
      c.setAttribute('aria-pressed', String(on));
    });
    items.forEach((el) => {
      const match = f === 'all' || el.dataset.brand === f;
      el.classList.toggle('hidden', !match);
    });
  });
});

// Shared Modal (Reels, All 24 Brand Logos, Zoomed Review Screenshots)
const modal = document.getElementById('modal');
const modalKicker = document.getElementById('modal-kicker');
const modalBody = document.getElementById('modal-body');
const modalPrev = document.getElementById('modal-prev');
const modalNext = document.getElementById('modal-next');
const modalClose = document.getElementById('modal-close');
let currentIdx = -1;

function openReel(code) {
  const r = REELS[code];
  if (!r) return;
  currentIdx = REEL_ORDER.indexOf(code);
  modalKicker.textContent = `${r.brand} · ${currentIdx + 1} / ${REEL_ORDER.length}`;
  modalPrev.hidden = false;
  modalNext.hidden = false;
  modalBody.innerHTML = `
    <div class="reel-modal-grid">
      <a class="modal-poster" href="${r.url}" target="_blank" rel="noopener noreferrer" aria-label="Watch on Instagram">
        <img src="${r.thumb}" alt="${r.title}">
      </a>
      <div class="modal-content">
        <h2 id="modal-title">${r.title}</h2>
        <p class="modal-meta">${r.meta}</p>
        <p class="modal-note">${r.note}</p>
        <blockquote class="modal-caption">${r.caption}</blockquote>
        <div class="modal-actions">
          <a class="btn btn-gold btn-sm" href="${r.url}" target="_blank" rel="noopener noreferrer">Watch on Instagram &nearr;</a>
        </div>
      </div>
    </div>
  `;
  if (!modal.open) modal.showModal();
  modalBody.scrollTop = 0;
}

document.querySelectorAll('[data-reel]').forEach((btn) => {
  btn.addEventListener('click', () => openReel(btn.dataset.reel));
});

document.getElementById('open-brands').addEventListener('click', () => {
  currentIdx = -1;
  modalKicker.textContent = 'All 24 brands';
  modalPrev.hidden = true;
  modalNext.hidden = true;
  modalBody.innerHTML = `
    <h2 id="modal-title" style="margin-bottom:18px;font-size:1.45rem">Brands I’ve worked with</h2>
    <div class="brands-logo-grid">
      ${BRANDS.map((b) => `<div class="brand-grid-item">${brandTileHtml(b)}<span>${b.name}</span></div>`).join('')}
    </div>
  `;
  modal.showModal();
  modalBody.scrollTop = 0;
});

document.querySelectorAll('[data-zoom]').forEach((btn) => {
  btn.addEventListener('click', () => {
    currentIdx = -1;
    modalKicker.textContent = btn.dataset.caption || 'Review screenshot';
    modalPrev.hidden = true;
    modalNext.hidden = true;
    modalBody.innerHTML = `<img class="zoom-img" src="${btn.dataset.zoom}" alt="${btn.dataset.caption || 'Review screenshot'}">`;
    modal.showModal();
    modalBody.scrollTop = 0;
  });
});

modalPrev.addEventListener('click', () => {
  if (currentIdx < 0) return;
  openReel(REEL_ORDER[(currentIdx - 1 + REEL_ORDER.length) % REEL_ORDER.length]);
});
modalNext.addEventListener('click', () => {
  if (currentIdx < 0) return;
  openReel(REEL_ORDER[(currentIdx + 1) % REEL_ORDER.length]);
});
modalClose.addEventListener('click', () => modal.close());
modal.addEventListener('click', (e) => {
  if (e.target === modal) modal.close();
});

// Copy helpers
async function copyText(str) {
  try {
    await navigator.clipboard.writeText(str);
  } catch {
    const t = document.createElement('textarea');
    t.value = str;
    t.style.position = 'fixed';
    t.style.opacity = '0';
    document.body.appendChild(t);
    t.select();
    document.execCommand('copy');
    t.remove();
  }
}

const copyEmail = document.getElementById('copy-email');
const copyStatus = document.getElementById('copy-status');
copyEmail.addEventListener('click', async () => {
  await copyText(copyEmail.dataset.copy);
  copyEmail.querySelector('span').textContent = 'Copied!';
  copyStatus.textContent = 'Email copied.';
  setTimeout(() => {
    copyEmail.querySelector('span').textContent = 'Copy Email';
    copyStatus.textContent = '';
  }, 2200);
});

const briefForm = document.getElementById('brief-form');
const briefStatus = document.getElementById('brief-status');
function makeNote() {
  const name = document.getElementById('brief-name').value.trim() || 'there';
  const note = document.getElementById('brief-note').value.trim();
  const picked = Array.from(briefForm.querySelectorAll('input[name="service"]:checked')).map((el) => el.value);
  const what = picked.length ? picked.join(', ') : 'content help';
  return {
    subject: `Quick note from ${name}`,
    body: `Hi Rahul,\n\nI’m ${name}. I need help with: ${what}.\n\n${note || 'Let me know when you’re free to chat.'}\n\nThanks!`
  };
}
briefForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const to = 'rahulpnair12@gmail.com';
  const { subject, body } = makeNote();
  const encTo = encodeURIComponent(to);
  const encSub = encodeURIComponent(subject);
  const encBody = encodeURIComponent(body);
  const ua = navigator.userAgent || '';
  const isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isAndroid = /Android/i.test(ua);
  const mailtoUrl = `mailto:${to}?subject=${encSub}&body=${encBody}`;

  if (isIOS) {
    // Open native Gmail app compose directly so To, Subject, and Body stay pre-filled
    const iosGmail = `googlegmail:///co?to=${encTo}&subject=${encSub}&body=${encBody}`;
    let leftPage = false;
    const onLeave = () => { leftPage = true; };
    const onVis = () => { if (document.hidden) leftPage = true; };
    window.addEventListener('pagehide', onLeave, { once: true });
    document.addEventListener('visibilitychange', onVis);
    window.location.href = iosGmail;
    briefStatus.textContent = 'Opening Gmail with your message ready.';
    setTimeout(() => {
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('pagehide', onLeave);
      if (!leftPage && !document.hidden) {
        window.location.href = mailtoUrl;
      }
    }, 1200);
    return;
  }

  if (isAndroid) {
    // mailto data URI scoped to Gmail app so To, Subject, and Body always pre-fill reliably
    const androidGmail = `intent:${to}?subject=${encSub}&body=${encBody}#Intent;scheme=mailto;package=com.google.android.gm;S.browser_fallback_url=${encodeURIComponent(mailtoUrl)};end`;
    window.location.href = androidGmail;
    briefStatus.textContent = 'Opening Gmail with your message ready.';
    return;
  }

  // Desktop: Gmail Web compose pre-fills To, Subject, and Body reliably
  const gmailWeb = `https://mail.google.com/mail/?view=cm&fs=1&to=${encTo}&su=${encSub}&body=${encBody}`;
  const win = window.open(gmailWeb, '_blank', 'noopener,noreferrer');
  if (!win) window.location.href = gmailWeb;
  briefStatus.textContent = 'Opening Gmail.';
});
