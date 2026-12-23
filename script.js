// Live IST clock in header (Trivandrum, Kerala)
const clockEl = document.getElementById('live-clock');
function updateClock() {
  if (!clockEl) return;
  try {
    const time = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    }).format(new Date());
    clockEl.textContent = `TVM · ${time}`;
  } catch {
    clockEl.textContent = 'TVM · IST';
  }
}
updateClock();
setInterval(updateClock, 30000);

// Mobile menu toggle
const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');
function setMenuOpen(open) {
  navMenu.classList.toggle('open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
menuToggle.addEventListener('click', () => setMenuOpen(!navMenu.classList.contains('open')));
navMenu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenuOpen(false)));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && navMenu.classList.contains('open')) {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

// Scroll progress & active nav highlight
const scrollBar = document.getElementById('scroll-bar');
const navLinks = Array.from(navMenu.querySelectorAll('a'));
const navSections = navLinks.map((a) => document.querySelector(a.getAttribute('href')));
let rafPending = false;
function onScroll() {
  rafPending = false;
  const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  scrollBar.style.transform = `scaleX(${Math.min(1, Math.max(0, window.scrollY / max))})`;
  const marker = window.innerHeight * 0.3;
  let active = -1;
  navSections.forEach((sec, idx) => {
    if (sec && sec.getBoundingClientRect().top <= marker) active = idx;
  });
  navLinks.forEach((link, idx) => {
    if (idx === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', () => {
  if (!rafPending) {
    rafPending = true;
    requestAnimationFrame(onScroll);
  }
}, { passive: true });
onScroll();

// Data for Reels, Case Studies, and Brands
const REEL_ORDER = [
  'DePWMUpO_wt',
  'DgsK0cCpAB5',
  'DeziujJzwjq',
  'DfCU_M0k5uQ',
  'DfKUoldgVk3',
  'De9fLg_PfLe',
  'DgADwrlTaUa',
  'DdbPwcVsrnJ',
  'DgACPIyTqxR',
  'De_yTtCBB9D'
];

const REELS = {
  DePWMUpO_wt: {
    frame: 'F-01',
    brand: 'Hermanos Burgers Qatar',
    handle: '@hermanosburgers.qa',
    date: '8 October 2026',
    title: 'Qatar, we’ve met before.',
    url: 'https://www.instagram.com/reel/DePWMUpO_wt/',
    embed: 'https://www.instagram.com/reel/DePWMUpO_wt/embed/',
    kpis: [['1.9K', 'Likes'], ['6', 'Comments'], ['QIFF', 'Launch teaser']],
    concept: 'Curiosity-first SUV backseat hook opening with bold “QATAR?” text, connecting Hermanos’ January 2026 Qatar International Food Festival buzz to its upcoming permanent Doha launch.',
    caption: 'Qatar, we’ve met before. 🇶🇦🍔\n\nJanuary 2026. Hermanos landed at the Qatar International Food Festival.\n\nThe burgers. The people. The energy. A chapter we couldn’t leave there.\n\nNow we’re getting ready for something permanent.\n\nBorn in Malta. Coming to Doha.\nWho’s ready for the first bite? 👀🔥'
  },
  DgsK0cCpAB5: {
    frame: 'F-02',
    brand: 'Work Connect TVM',
    handle: '@therahulpradeep × @work.connect.tvm',
    date: '8 December 2026',
    title: 'POV: You started a community in Trivandrum',
    url: 'https://www.instagram.com/reel/DgsK0cCpAB5/',
    embed: 'https://www.instagram.com/reel/DgsK0cCpAB5/embed/',
    kpis: [['1.7K', 'Likes'], ['386', 'Comments'], ['TVM', 'Comment funnel']],
    concept: 'POV arrival shot outside a local café launching a Trivandrum co-working community for freelancers, consultants, and founders — paired with a comment-keyword “TVM” organic DM funnel.',
    caption: 'Trivandrum peeps\n\nAre you looking for a like-minded community where you can chill, hang out AND get some work done? 😳\n\nWe’re starting a co-working community in TVM where you can work alongside like-minded folks, make new friends, chill, hang out and even play some board games once the laptops close. 🥳\n\nBasically, work, yap, connect and repeat.\n\nComment “TVM” and we’ll get you in! 😋✨'
  },
  DeziujJzwjq: {
    frame: 'F-03',
    brand: 'Hermanos Burgers Qatar',
    handle: '@hermanosburgers.qa',
    date: '22 October 2026',
    title: 'Before the First Bite — Episode 02',
    url: 'https://www.instagram.com/reel/DeziujJzwjq/',
    embed: 'https://www.instagram.com/reel/DeziujJzwjq/embed/',
    kpis: [['189', 'Likes'], ['7', 'Comments'], ['Ep. 02', 'Brand series']],
    concept: 'Founder-style episodic storytelling reel highlighting flavour, packaging, guest experience, and Hermanos’ ambition to earn its place beside established brands in Doha.',
    caption: 'Qatar, we’re bringing our own character to the table. 🇶🇦🍔\n\nThe flavour of the burger. The packaging in your hands. The way you feel when you walk through our doors.\n\nIn Episode 02 of “Before the First Bite”, I share the ambition behind Hermanos and how we’re working to earn our place alongside established brands.\n\nFrom Malta to Qatar, our story continues. 🇲🇹✈️🇶🇦'
  },
  DfCU_M0k5uQ: {
    frame: 'F-04',
    brand: 'Marine World Public Aquarium',
    handle: '@marineworld_public_aquarium',
    date: '28 October 2026',
    title: 'Tiny smiles, curious minds',
    url: 'https://www.instagram.com/reel/DfCU_M0k5uQ/',
    embed: 'https://www.instagram.com/reel/DfCU_M0k5uQ/embed/',
    kpis: [['161', 'Likes'], ['2', 'Comments'], ['Family', 'Experience reel']],
    concept: 'Warm experiential showcase featuring visiting schoolchildren at the Fish Feeding zone in Chavakad, Thrissur — positioning Marine World as a memorable family & school destination.',
    caption: 'Tiny smiles, curious minds and fascinating marine life, there’s something magical for everyone at Marine World! 🐟\n\nMake your next family outing an experience your little ones will never forget. 🐬\n\n📍 Chavakad, Thrissur, India'
  },
  DfKUoldgVk3: {
    frame: 'F-05',
    brand: 'Mattancherry Kitchen',
    handle: '@mattancherrykitchen',
    date: '31 October 2026',
    title: 'New Location Launch Interview — Kadavanthra',
    url: 'https://www.instagram.com/reel/DfKUoldgVk3',
    embed: 'https://www.instagram.com/reel/DfKUoldgVk3/embed/',
    kpis: [['134', 'Likes'], ['34', 'Comments'], ['ML', 'Kitchen interview']],
    concept: 'On-camera Malayalam interview filmed beside silver cooking pots inside the kitchen, reassuring loyal diners that the move to Kadavanthra preserves authentic Mattancherry flavour.',
    caption: 'സ്ഥലം മാറി, പക്ഷെ ആ തനി മട്ടാഞ്ചേരി രുചിക്ക് ഒരു മാറ്റവുമില്ല! ❤️\n\nപുതിയ ലൊക്കേഷനിൽ, പുതിയ തുടക്കവുമായി മട്ടാഞ്ചേരി കിച്ചൺ ഇനി കടവന്ത്രയിൽ! 😋\n\n📍 Mattancherry Kitchen, Kadavanthra'
  },
  De9fLg_PfLe: {
    frame: 'F-06',
    brand: 'Mattancherry Kitchen',
    handle: '@y_but_why × @mattancherrykitchen',
    date: '26 October 2026',
    title: 'Mattancherry in Kadavanthra?!',
    url: 'https://www.instagram.com/reel/De9fLg_PfLe/',
    embed: 'https://www.instagram.com/reel/De9fLg_PfLe/embed/',
    kpis: [['121', 'Likes'], ['50', 'Comments'], ['Collab', 'Food-vlog hook']],
    concept: 'Storefront creator collaboration introducing Kochi diners to the Kadavanthra opening using curiosity framing and a biryani hook — driving strong local comment engagement.',
    caption: 'Mattancherry in Kadavanthra?! 👀\n\nA little taste of Mattancherry, right here in kadavanthra, Kochi.\n\nWe dropped by Mattancherry Kitchen to see what’s cooking. And yes, there’s biryani involved. 👀'
  },
  DgADwrlTaUa: {
    frame: 'F-07',
    brand: 'Marine World Public Aquarium',
    handle: '@marineworld_public_aquarium',
    date: '21 November 2026',
    title: 'Under-the-Sea Wonders (Malayalam)',
    url: 'https://www.instagram.com/reel/DgADwrlTaUa/',
    embed: 'https://www.instagram.com/reel/DgADwrlTaUa/embed/',
    kpis: [['102', 'Likes'], ['ML', 'Presenter script'], ['Thrissur', 'Local attraction']],
    concept: 'Regional Malayalam presenter-led reel crafted to spark local family visits and enquiries for Marine World Public Aquarium in Chavakad, Thrissur.',
    caption: 'കടലിനടിയിലെ അത്ഭുതങ്ങൾ ഇനി നേരിൽ കാണാം! 🐠🌊\nVisit Marine World and make your day extraordinary!\n📍 Chavakad, Thrissur, India'
  },
  DdbPwcVsrnJ: {
    frame: 'F-08',
    brand: 'Intellectra Tech',
    handle: '@intellectra_tech',
    date: '18 September 2026',
    title: 'We’re Hiring: Performance Marketer!',
    url: 'https://www.instagram.com/p/DdbPwcVsrnJ',
    embed: 'https://www.instagram.com/p/DdbPwcVsrnJ/embed/',
    kpis: [['95', 'Likes'], ['1', 'Comment'], ['Hiring', 'Video post']],
    concept: 'Direct-to-camera recruitment creative turning a standard performance marketer listing into an energetic, human hiring video post.',
    caption: 'We’re Hiring: Performance Marketer!\n\nAre you passionate about digital advertising, campaign optimization, and generating measurable results?\n\nWe’re looking for a Performance Marketer to join our team and take ownership of performance-driven campaigns.'
  },
  DgACPIyTqxR: {
    frame: 'F-09',
    brand: 'Marine World Public Aquarium',
    handle: '@marineworld_public_aquarium',
    date: '21 November 2026',
    title: 'India’s largest public aquarium',
    url: 'https://www.instagram.com/reel/DgACPIyTqxR',
    embed: 'https://www.instagram.com/reel/DgACPIyTqxR/embed/',
    kpis: [['88', 'Likes'], ['Hook', 'Authority opener'], ['Kerala', 'Destination']],
    concept: 'Subtitled presenter reel opening with a clear curiosity hook — “Did you know that India’s largest public aquarium is right here in Kerala?” — driving discovery and enquiries.',
    caption: '🌊 Dive into an Ocean of Wonders at Marine World! 🐠🐬\nDiscover the magic of marine life at India’s Largest Public Aquarium!\n📍 Chavakad, Thrissur, India'
  },
  De_yTtCBB9D: {
    frame: 'F-10',
    brand: 'Techtau Training Center',
    handle: '@techtautraining',
    date: '27 October 2026',
    title: 'Hiring Riggers — GCC Opportunities',
    url: 'https://www.instagram.com/reel/De_yTtCBB9D',
    embed: 'https://www.instagram.com/reel/De_yTtCBB9D/embed/',
    kpis: [['13', 'Likes'], ['GCC', 'Career lead-gen'], ['Script', 'On-camera reel']],
    concept: 'Clear, action-driven recruitment announcement targeting skilled riggers seeking GCC opportunities, emphasizing training support and direct enquiry numbers.',
    caption: 'HIRING RIGGERS – GCC OPPORTUNITIES! 🌍\nReady to take your career to the next level? Build your future in the GCC with exciting opportunities for skilled riggers! 🦺\n✅ Exciting overseas career opportunities\n✅ Professional training and certification support'
  }
};

const ALL_BRANDS = [
  'Akam Mental Health', 'Al Telal', 'Alwakas Fiberglass Industry', 'Aquaguard',
  'Arcadea Builders and Interiors', 'Bookworks', 'Borrow & Lend Solutions', 'Dhathri Ayurveda Hospital',
  'Ekaa Design Collective', 'Evergreen Power Solutions', 'Exceedios', 'Global Service Solutions',
  'Hermanos Burgers (USA & Qatar)', 'HiKitty UK', 'Intellectra Tech', 'Juan Co',
  'Lakza Gold & Diamonds', 'Marine World Public Aquarium', 'Mattancherry Kitchen', 'Ocular Optics',
  'Techtau Training Center', 'THiNC Institute of Design', 'Uni Ark Study Abroad', 'Work Connect TVM'
];

// Screening Room Filters & Layout Switcher
const filterChips = document.querySelectorAll('.filter-chip');
const reelFrames = Array.from(document.querySelectorAll('.reel-frame'));
const reelCount = document.getElementById('reel-count');
const reelDeck = document.getElementById('reel-deck');
const viewGrid = document.getElementById('view-grid');
const viewList = document.getElementById('view-list');

filterChips.forEach((chip) => {
  chip.addEventListener('click', () => {
    const brand = chip.dataset.filter;
    filterChips.forEach((c) => {
      const active = c === chip;
      c.classList.toggle('active', active);
      c.setAttribute('aria-pressed', String(active));
    });
    let shown = 0;
    reelFrames.forEach((frame) => {
      const match = brand === 'all' || frame.dataset.brand === brand;
      frame.classList.toggle('is-hidden', !match);
      if (match) shown += 1;
    });
    reelCount.textContent = `${shown} / ${reelFrames.length}`;
  });
});

function setView(mode) {
  const isList = mode === 'list';
  reelDeck.classList.toggle('is-list', isList);
  viewGrid.classList.toggle('active', !isList);
  viewList.classList.toggle('active', isList);
  viewGrid.setAttribute('aria-pressed', String(!isList));
  viewList.setAttribute('aria-pressed', String(isList));
}
viewGrid.addEventListener('click', () => setView('grid'));
viewList.addEventListener('click', () => setView('list'));

// Slide-Over Dossier Drawer
const drawer = document.getElementById('drawer');
const drawerKicker = document.getElementById('drawer-kicker');
const drawerBody = document.getElementById('drawer-body');
const drawerPrev = document.getElementById('drawer-prev');
const drawerNext = document.getElementById('drawer-next');
const drawerClose = document.getElementById('drawer-close');
let currentReelIndex = -1;

function showDrawer(isReel) {
  drawerPrev.hidden = !isReel;
  drawerNext.hidden = !isReel;
  if (!drawer.open) drawer.showModal();
  drawerBody.scrollTop = 0;
}

function renderReelDrawer(code) {
  const data = REELS[code];
  if (!data) return;
  currentReelIndex = REEL_ORDER.indexOf(code);
  drawerKicker.textContent = `${data.frame} / ${data.brand.toUpperCase()}`;
  drawerBody.innerHTML = `
    <h2 id="drawer-title">${data.title}</h2>
    <p class="drawer-handle">${data.handle} · ${data.date}</p>
    <div class="drawer-kpis">
      ${data.kpis.map(([v, l]) => `<div><strong>${v}</strong><span>${l}</span></div>`).join('')}
    </div>
    <div class="drawer-section">
      <h3>Role &amp; Strategy Breakdown</h3>
      <p><strong>Creative direction, content strategy, scripting &amp; implementation.</strong> ${data.concept}</p>
    </div>
    <div class="drawer-section">
      <h3>Caption Excerpt</h3>
      <blockquote class="drawer-caption">${data.caption}</blockquote>
    </div>
    <div class="drawer-embed" id="ig-embed-box">
      <button type="button" class="btn btn-outline btn-sm" id="btn-load-embed">Load live Instagram preview</button>
      <small>On-demand embed from Instagram. If blocked by a browser extension, open directly below.</small>
    </div>
    <div class="drawer-actions">
      <a class="btn btn-cobalt" href="${data.url}" target="_blank" rel="noopener noreferrer">Open on Instagram ↗</a>
    </div>
  `;
  document.getElementById('btn-load-embed').addEventListener('click', () => {
    const box = document.getElementById('ig-embed-box');
    box.innerHTML = `<iframe src="${data.embed}" title="Instagram embed: ${data.title}" loading="lazy" allow="encrypted-media; picture-in-picture"></iframe><small>Preview stays blank? Use “Open on Instagram ↗” below.</small>`;
  });
  showDrawer(true);
}

function renderCaseDrawer(id) {
  currentReelIndex = -1;
  if (id === 'exceedios') {
    drawerKicker.textContent = 'CASE STUDY / APRIL – NOVEMBER 2024';
    drawerBody.innerHTML = `
      <h2 id="drawer-title">Exceedios</h2>
      <p class="drawer-handle">X Ghostwriter &amp; Content Strategist · Consulting</p>
      <div class="drawer-kpis">
        <div><strong>3,000+</strong><span>Followers in 6 mo</span></div>
        <div><strong>25K+</strong><span>Monthly impressions</span></div>
        <div><strong>100+</strong><span>Qualified leads</span></div>
      </div>
      <div class="drawer-section">
        <h3>The Challenge</h3>
        <p>Kamil Kozar runs Poland’s eCommerce Google Ads agency. His X account had gone inactive (~200 monthly impressions). The goal was to rebuild trust with DTC store owners and turn organic threads into steady inbound calls.</p>
      </div>
      <div class="drawer-section">
        <h3>Execution</h3>
        <p>Wrote high-intent threads around SEO and Google Ads problems, topped with comment-keyword funnels (like “Comment SEO for the free guide”) driving 12–15 qualified leads monthly. Also helped script Kamil’s 12-hour YouTube course (38K+ views, 1.8K new subscribers).</p>
      </div>
      <img class="drawer-img" src="./assets/work/exceedios.webp" alt="Kamil Kozar YouTube channel featuring the 12-hour Google Ads course">
      <p class="drawer-note">Intellectual and creative property written for Kamil is NDA-bound; only publicly visible posts and reported outcomes are shared.</p>
      <div class="drawer-actions">
        <a class="btn btn-cobalt" href="https://x.com/kamil_kozar" target="_blank" rel="noopener noreferrer">Kamil on X ↗</a>
        <a class="btn btn-outline" href="https://www.youtube.com/@kamil_kozar" target="_blank" rel="noopener noreferrer">YouTube Channel ↗</a>
        <a class="btn btn-outline" href="https://exceedios.com/" target="_blank" rel="noopener noreferrer">Exceedios ↗</a>
      </div>
    `;
  } else {
    drawerKicker.textContent = 'CASE STUDY / FEBRUARY – AUGUST 2025';
    drawerBody.innerHTML = `
      <h2 id="drawer-title">THiNC Institute of Design</h2>
      <p class="drawer-handle">Content Writer · Full Time</p>
      <div class="drawer-kpis">
        <div><strong>30+</strong><span>Social posts / mo</span></div>
        <div><strong>15+</strong><span>Video scripts / mo</span></div>
        <div><strong>50+</strong><span>Total pieces / mo</span></div>
      </div>
      <div class="drawer-section">
        <h3>The Approach</h3>
        <p>Researched the real questions prospective design students and parents ask about NIFT, NID, UCEED, B.Des, and B.Arch. Used storytelling and real career-path examples to simplify complex exam and career decisions into clear, on-brand content.</p>
      </div>
      <div class="drawer-section">
        <h3>On-Camera Trial Video</h3>
        <p>Scripted and presented a B.Des career-options video to show how concepts translate smoothly from doc to screen.</p>
      </div>
      <img class="drawer-img" src="./assets/work/thinc.webp" alt="Rahul presenting a B.Des career video for THiNC">
      <p class="drawer-note">Most internal THiNC creative assets are NDA-bound; linked videos are publicly published samples.</p>
      <div class="drawer-actions">
        <a class="btn btn-cobalt" href="https://youtu.be/VXEFPpeHHOU" target="_blank" rel="noopener noreferrer">Watch Trial Video ↗</a>
        <a class="btn btn-outline" href="https://youtube.com/playlist?list=PLaMxJekmvCN9wUerVM7EUVtSpeDVY09GZ" target="_blank" rel="noopener noreferrer">Playlist ↗</a>
        <a class="btn btn-outline" href="https://www.instagram.com/thincinstitute" target="_blank" rel="noopener noreferrer">Instagram ↗</a>
      </div>
    `;
  }
  showDrawer(false);
}

function renderBrandsDrawer() {
  currentReelIndex = -1;
  drawerKicker.textContent = 'DIRECTORY / 24 BRANDS & COMMUNITIES';
  drawerBody.innerHTML = `
    <h2 id="drawer-title">Brands I’ve worked with</h2>
    <p class="drawer-handle">Across healthcare, F&amp;B, EdTech, B2B, luxury retail &amp; attractions</p>
    <ul class="drawer-brands">
      ${ALL_BRANDS.map((b) => `<li>${b}</li>`).join('')}
    </ul>
  `;
  showDrawer(false);
}

document.querySelectorAll('[data-reel]').forEach((btn) => {
  btn.addEventListener('click', () => renderReelDrawer(btn.dataset.reel));
});
document.querySelectorAll('[data-case]').forEach((btn) => {
  btn.addEventListener('click', () => renderCaseDrawer(btn.dataset.case));
});
document.getElementById('open-brands').addEventListener('click', renderBrandsDrawer);

drawerPrev.addEventListener('click', () => {
  if (currentReelIndex < 0) return;
  const next = (currentReelIndex - 1 + REEL_ORDER.length) % REEL_ORDER.length;
  renderReelDrawer(REEL_ORDER[next]);
});
drawerNext.addEventListener('click', () => {
  if (currentReelIndex < 0) return;
  const next = (currentReelIndex + 1) % REEL_ORDER.length;
  renderReelDrawer(REEL_ORDER[next]);
});
drawerClose.addEventListener('click', () => drawer.close());
drawer.addEventListener('click', (e) => {
  if (e.target === drawer) drawer.close();
});
drawer.addEventListener('close', () => {
  drawerBody.innerHTML = '';
});

// Copy email & Project Brief Composer
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    document.execCommand('copy');
    area.remove();
  }
}

const copyEmailBtn = document.getElementById('copy-email');
const copyStatus = document.getElementById('copy-status');
copyEmailBtn.addEventListener('click', async () => {
  const email = copyEmailBtn.dataset.copy;
  await copyText(email);
  copyEmailBtn.classList.add('copied');
  copyEmailBtn.querySelector('span').textContent = 'Copied';
  copyStatus.textContent = `Copied ${email}`;
  setTimeout(() => {
    copyEmailBtn.classList.remove('copied');
    copyEmailBtn.querySelector('span').textContent = 'Copy';
    copyStatus.textContent = '';
  }, 2400);
});

const briefForm = document.getElementById('brief-form');
const briefStatus = document.getElementById('brief-status');
function composeBrief() {
  const name = document.getElementById('brief-name').value.trim() || 'there';
  const note = document.getElementById('brief-note').value.trim();
  const services = Array.from(briefForm.querySelectorAll('input[name="service"]:checked')).map((el) => el.value);
  const serviceText = services.length ? services.join(', ') : 'Content project';
  const body = `Hi Rahul,\n\nI’m ${name}. I’d love to chat about: ${serviceText}.\n\n${note || 'Looking forward to discussing timeline and scope.'}\n\nThanks!`;
  return { subject: `Project inquiry — ${serviceText}`, body };
}
briefForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const { subject, body } = composeBrief();
  window.location.href = `mailto:rahulpnair12@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  briefStatus.textContent = 'Opening your email app with the drafted brief.';
});
document.getElementById('copy-brief').addEventListener('click', async () => {
  const { body } = composeBrief();
  await copyText(body);
  briefStatus.textContent = 'Brief copied — paste it into Instagram, X, or LinkedIn DMs!';
});
