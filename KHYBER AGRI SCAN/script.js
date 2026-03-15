/* ==============================
   KAS — Khyber Agri-Scan
   Main JavaScript
   ============================== */

// ── NAVBAR: scroll glass effect ──
const navbar = document.getElementById('navbar');
const navWrap = navbar?.querySelector('.nav-wrap');
window.addEventListener('scroll', () => {
  if (navWrap) {
    if (window.scrollY > 60) {
      navWrap.style.background = 'rgba(6,14,6,0.97)';
      navWrap.style.borderBottomColor = 'rgba(29,185,122,0.12)';
    } else {
      navWrap.style.background = 'rgba(6,14,6,0.75)';
      navWrap.style.borderBottomColor = 'rgba(29,185,122,0.10)';
    }
  }
});

// ── HAMBURGER ──
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
let menuOpen = false;
hamburger?.addEventListener('click', () => {
  menuOpen = !menuOpen;
  if (menuOpen) {
    navMenu.style.cssText = `
      display:flex; flex-direction:column;
      position:fixed; top:60px; left:0; right:0; bottom:0;
      background:rgba(6,14,6,0.98);
      padding:2rem 1.5rem; gap:0.4rem;
      border-top:1px solid rgba(29,185,122,0.1);
      z-index:998; backdrop-filter:blur(20px);
      overflow-y:auto; animation:fadeIn 0.2s ease;
    `;
    hamburger.innerHTML = `<span style="transform:rotate(45deg) translate(5px,5px)"></span>
      <span style="opacity:0"></span>
      <span style="transform:rotate(-45deg) translate(5px,-5px)"></span>`;
  } else {
    navMenu.style.cssText = 'display:none';
    hamburger.innerHTML = '<span></span><span></span><span></span>';
  }
});

// ── LOGIN MODAL ──
const loginBtn = document.getElementById('loginBtn');
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const mtabLogin = document.getElementById('mtabLogin');
const mtabSignup = document.getElementById('mtabSignup');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');

loginBtn?.addEventListener('click', () => {
  modalOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
});
modalClose?.addEventListener('click', closeModal);
modalOverlay?.addEventListener('click', (e) => { if (e.target === modalOverlay) closeModal(); });
function closeModal() {
  modalOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

mtabLogin?.addEventListener('click', () => {
  mtabLogin.classList.add('active');
  mtabSignup.classList.remove('active');
  loginForm.classList.remove('hidden');
  signupForm.classList.add('hidden');
});
mtabSignup?.addEventListener('click', () => {
  mtabSignup.classList.add('active');
  mtabLogin.classList.remove('active');
  signupForm.classList.remove('hidden');
  loginForm.classList.add('hidden');
});

// ── COUNTER ANIMATION (hero metrics) ──
function animateCounter(el, target, duration = 1800) {
  let start = 0;
  const step = (timestamp) => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(ease * target);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target;
  };
  requestAnimationFrame(step);
}

const countersObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.hm-n[data-target]').forEach(el => {
        animateCounter(el, parseInt(el.dataset.target));
      });
      countersObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });
const heroMetrics = document.querySelector('.hero-metrics');
if (heroMetrics) countersObserver.observe(heroMetrics);

// ── REVEAL ON SCROLL ──
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 80);
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });
document.querySelectorAll('[data-reveal]').forEach(el => revealObs.observe(el));

// ── IMPACT + FEATURE CARDS fade-in ──
const style = document.createElement('style');
style.textContent = `
  .impact-card, .bento-card {
    opacity: 0; transform: translateY(22px);
    transition: opacity 0.6s ease, transform 0.6s ease;
  }
  .impact-card.vis, .bento-card.vis { opacity: 1; transform: none; }
  .impact-card:nth-child(2) { transition-delay: 0.12s; }
  .impact-card:nth-child(3) { transition-delay: 0.24s; }
`;
document.head.appendChild(style);

const cardObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('vis');
      cardObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.impact-card, .bento-card').forEach(el => cardObs.observe(el));

// ── PHONE TILT (mouse parallax) ──
const bentoPhone = document.getElementById('bentoPhone');
document.addEventListener('mousemove', (e) => {
  if (!bentoPhone) return;
  const rect = bentoPhone.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const dx = (e.clientX - cx) / (window.innerWidth / 2);
  const dy = (e.clientY - cy) / (window.innerHeight / 2);
  bentoPhone.querySelector('.phone-shell').style.transform =
    `perspective(800px) rotateY(${dx * 5}deg) rotateX(${-dy * 4}deg)`;
});

// ── WAVEFORM ANIMATION (phone) ──
const phoneWave = document.getElementById('phoneWave');
const voiceWaveBar = document.getElementById('voiceWaveBar');
function animateWave(container) {
  if (!container) return;
  setInterval(() => {
    container.querySelectorAll('span').forEach(span => {
      const h = Math.floor(Math.random() * 12) + 3;
      span.style.height = h + 'px';
    });
  }, 180);
}
animateWave(phoneWave);
animateWave(voiceWaveBar);

// ── DRONE SPRAY DROPS ──
const sprayDrops = document.getElementById('sprayDrops');
function addDrop() {
  if (!sprayDrops) return;
  const drop = document.createElement('div');
  drop.style.cssText = `
    width:2px;height:6px;border-radius:100px;
    background:rgba(29,185,122,0.7);
    animation:dropFall 0.8s linear forwards;
    margin:0 1px;
  `;
  sprayDrops.appendChild(drop);
  setTimeout(() => drop.remove(), 900);
}
const dropStyle = document.createElement('style');
dropStyle.textContent = `@keyframes dropFall{0%{transform:translateY(0);opacity:0.8}100%{transform:translateY(24px);opacity:0}}`;
document.head.appendChild(dropStyle);
setInterval(addDrop, 300);

// ── WAITLIST FORM ──
const waitlistForm = document.getElementById('waitlistForm');
const wfSuccess = document.getElementById('wfSuccess');
waitlistForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('wfName')?.value;
  const phone = document.getElementById('wfPhone')?.value;
  if (name && phone) {
    waitlistForm.style.display = 'none';
    wfSuccess.classList.add('show');
  }
});

// ── MODAL FORMS ──
loginForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  closeModal();
  // Could show a toast
});
signupForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  closeModal();
});

// ── SMOOTH-SCROLL for anchor links ──
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (menuOpen) {
        menuOpen = false;
        navMenu.style.display = 'none';
      }
    }
  });
});

// ── PARALLAX: hero scene layers ──
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  const sky = document.querySelector('.scene-sky');
  const mountains = document.querySelector('.scene-mountains');
  if (sky) sky.style.transform = `translateY(${y * 0.15}px)`;
  if (mountains) mountains.style.transform = `translateY(${y * 0.25}px)`;
});

// ── DRONE SECTION: subtle mouse tilt ──
const droneVisual = document.getElementById('droneVisual');
droneVisual?.addEventListener('mousemove', (e) => {
  const rect = droneVisual.getBoundingClientRect();
  const mx = (e.clientX - rect.left) / rect.width - 0.5;
  const my = (e.clientY - rect.top) / rect.height - 0.5;
  const model = droneVisual.querySelector('.drone-model');
  if (model) model.style.transform = `translateY(-10px) rotateX(${-my * 8}deg) rotateY(${mx * 10}deg)`;
});
droneVisual?.addEventListener('mouseleave', () => {
  const model = droneVisual.querySelector('.drone-model');
  if (model) model.style.transform = '';
});

// ── HOTSPOT: touch support ──
document.querySelectorAll('.hotspot').forEach(hs => {
  hs.addEventListener('click', (e) => {
    e.stopPropagation();
    const tip = hs.querySelector('.hs-tooltip');
    if (!tip) return;
    const wasVisible = tip.style.display === 'block';
    document.querySelectorAll('.hs-tooltip').forEach(t => t.style.display = '');
    tip.style.display = wasVisible ? '' : 'block';
  });
});
document.addEventListener('click', () => {
  document.querySelectorAll('.hs-tooltip').forEach(t => t.style.display = '');
});

// ── ESC closes modal ──
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modalOverlay?.classList.contains('open')) closeModal();
});

// ── Logo easter-egg ──
document.getElementById('topLogo')?.addEventListener('dblclick', () => {
  console.log('%c🌿 KAS — Khyber Agri-Scan', 'font-size:20px;color:#1DB97A;font-weight:800');
  console.log('%cPowered by IMRANIC.AI | Pakistan\'s First AI Agri Platform', 'color:#D4A017;font-size:13px');
});

// ── LIVE LEAF SCANNER DRAG & DROP & ANIMATION ──
const scanUploadArea = document.getElementById('scanUploadArea');
const scanFileInput = document.getElementById('scanFileInput');
const scanUploadContent = document.getElementById('scanUploadContent');
const scanPreviewWrapper = document.getElementById('scanPreviewWrapper');
const scanPreviewImg = document.getElementById('scanPreviewImg');
const scanOverlay = document.getElementById('scanOverlay');
const scanResultsPanel = document.getElementById('scanResultsPanel');

if (scanUploadArea) {
  // Drag and drop events
  ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
    scanUploadArea.addEventListener(eventName, preventDefaults, false);
  });
  function preventDefaults(e) {
    e.preventDefault();
    e.stopPropagation();
  }
  ['dragenter', 'dragover'].forEach(eventName => {
    scanUploadArea.addEventListener(eventName, () => scanUploadArea.classList.add('dragover'), false);
  });
  ['dragleave', 'drop'].forEach(eventName => {
    scanUploadArea.addEventListener(eventName, () => scanUploadArea.classList.remove('dragover'), false);
  });

  // Handle Drop
  scanUploadArea.addEventListener('drop', (e) => {
    let dt = e.dataTransfer;
    let files = dt.files;
    handleScanFiles(files);
  });

  // Handle Input change
  scanFileInput.addEventListener('change', function () {
    handleScanFiles(this.files);
  });
}

function handleScanFiles(files) {
  if (files.length === 0) return;
  const file = files[0];

  if (!file.type.startsWith('image/')) {
    alert('Please upload an image file.');
    return;
  }

  // Hide upload content, show preview
  scanUploadContent.style.opacity = '0';
  setTimeout(() => {
    scanUploadContent.style.display = 'none';
  }, 300);

  const reader = new FileReader();
  reader.onload = (e) => {
    scanPreviewImg.src = e.target.result;
    scanPreviewWrapper.classList.add('active');

    // Start fake scanning process
    startMockScan();
  };
  reader.readAsDataURL(file);
}

function startMockScan() {
  // Hide results if already shown
  scanResultsPanel.classList.remove('active');

  // Show scanning laser overlay
  scanOverlay.classList.add('active');

  // Simulate API delay (3 seconds)
  setTimeout(() => {
    // End scan
    scanOverlay.classList.remove('active');
    // Reveal Results
    scanResultsPanel.classList.add('active');

    // Smooth scroll to results
    setTimeout(() => {
      scanResultsPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);

  }, 3000);
}

// Global function to reset the scanner from the result panel
window.resetScanner = function () {
  scanResultsPanel.classList.remove('active');
  scanPreviewWrapper.classList.remove('active');
  scanPreviewImg.src = "";
  scanFileInput.value = "";

  scanUploadContent.style.display = 'flex';
  setTimeout(() => {
    scanUploadContent.style.opacity = '1';
  }, 50);
};

// ── SMART COMMAND CENTER INTERACTIVITY ──
const cardMap = document.getElementById('cardMap');
const cardVoice = document.getElementById('cardVoice');
const cardDoctor = document.getElementById('cardDoctor');

const phoneVoiceLayer = document.getElementById('phoneVoiceLayer');
const phoneVideoLayer = document.getElementById('phoneVideoLayer');
const phoneWaveInner = document.getElementById('phoneWave');
const phoneVoiceText = document.getElementById('phoneVoiceText');
const cardVoiceWaveBar = document.getElementById('voiceWaveBar');
const voiceSampleText = document.getElementById('voiceSampleText');
const apmLabel = document.querySelector('.apm-label');
const apmFill = document.querySelector('.apm-fill');

let voiceAiTimeout; // Global timeout to handle interruption

function removeAllActiveCards() {
  clearTimeout(voiceAiTimeout); // Stop any running AI simulations

  [cardMap, cardVoice, cardDoctor].forEach(card => card?.classList.remove('bc-active'));
  // Reset phone layers
  phoneVideoLayer?.classList.remove('active');
  phoneVoiceLayer?.classList.remove('ps-hidden');

  if (phoneWaveInner) {
    phoneWaveInner.style.opacity = '0';
    Array.from(phoneWaveInner.children).forEach(span => span.style.animationPlayState = 'running'); // Reset animation
  }
  if (phoneVoiceText) phoneVoiceText.textContent = "Tap mic to speak";

  if (cardVoiceWaveBar) cardVoiceWaveBar.style.opacity = '0';
  if (voiceSampleText) voiceSampleText.textContent = '"Tap to start speaking"';

  const psvMicPath = document.querySelector('.psv-mic path');
  if (psvMicPath) psvMicPath.setAttribute('stroke', '#D4A017'); // Reset mic color to gold
}

if (cardMap) {
  cardMap.addEventListener('click', () => {
    removeAllActiveCards();
    cardMap.classList.add('bc-active');

    // Simulate fetching different field health
    const newHealth = Math.floor(Math.random() * (99 - 70 + 1)) + 70;

    if (apmLabel) apmLabel.textContent = `Field ${newHealth}%`;
    if (apmFill) {
      apmFill.style.width = '0%';
      setTimeout(() => {
        apmFill.style.width = `${newHealth}%`;
        if (newHealth < 80) {
          apmFill.style.background = 'var(--gold)';
        } else {
          apmFill.style.background = 'var(--emerald)';
        }
      }, 50);
    }
  });
}

if (cardVoice) {
  cardVoice.addEventListener('click', () => {
    removeAllActiveCards();
    cardVoice.classList.add('bc-active');

    // PHASE 1: Listening
    if (phoneWaveInner) phoneWaveInner.style.opacity = '1';
    if (cardVoiceWaveBar) cardVoiceWaveBar.style.opacity = '1';

    if (phoneVoiceText) phoneVoiceText.textContent = "Listening... (Pashto)";
    if (voiceSampleText) voiceSampleText.textContent = "زما د مڼو باغ ته ستاسې مرسته پکار ده"; // "My apple orchard needs your help"

    voiceAiTimeout = setTimeout(() => {
      // PHASE 2: Processing
      if (phoneWaveInner) {
        Array.from(phoneWaveInner.children).forEach(span => span.style.animationPlayState = 'paused');
        phoneWaveInner.style.opacity = '0.5';
      }
      if (cardVoiceWaveBar) cardVoiceWaveBar.style.opacity = '0.5';
      if (phoneVoiceText) phoneVoiceText.textContent = "Processing audio...";

      voiceAiTimeout = setTimeout(() => {
        // PHASE 3: AI Response
        if (phoneWaveInner) phoneWaveInner.style.opacity = '0';
        if (cardVoiceWaveBar) cardVoiceWaveBar.style.opacity = '0';

        const psvMicPath = document.querySelector('.psv-mic path');
        if (psvMicPath) psvMicPath.setAttribute('stroke', '#1DB97A'); // Green mic for success

        if (phoneVoiceText) {
          // Formatting response using a span with the Pashto font class for the Urdu/Pashto text
          phoneVoiceText.innerHTML = `AI: Apply Copper Fungicide. <span class="ps-font" style="color:var(--emerald);">[مسو فنګس وژونکي پلي کړئ]</span>`;
        }
      }, 2000);

    }, 2500);

  });
}

if (cardDoctor) {
  cardDoctor.addEventListener('click', () => {
    removeAllActiveCards();
    cardDoctor.classList.add('bc-active');

    // Hide standard layers, show Video layer
    phoneVoiceLayer?.classList.add('ps-hidden');
    phoneVideoLayer?.classList.add('active');
  });
}

const btnEndCall = document.getElementById('btnEndCall');
if (btnEndCall) {
  btnEndCall.addEventListener('click', (e) => {
    e.stopPropagation(); // prevent triggering other card clicks just in case
    removeAllActiveCards();
  });
}

// ── MULTILINGUAL GOOGLE TRANSLATE HANDLER ──
window.changeLanguage = function (langCode) {
  event.preventDefault(); // Prevent default link behavior if applicable

  // Set the language in a cookie for Google Translate
  document.cookie = `googtrans=/en/${langCode}; path=/; domain=${window.location.hostname}`;
  document.cookie = `googtrans=/en/${langCode}; path=/`;

  // Update the dropdown trigger text visually
  const triggerBtn = document.querySelector('.lang-switcher');
  if (triggerBtn) {
    let newText = "EN";
    if (langCode === 'ps') newText = "PS";
    if (langCode === 'ur') newText = "UR";

    // Replace text node while preserving SVG icons
    Array.from(triggerBtn.childNodes).forEach(node => {
      if (node.nodeType === Node.TEXT_NODE && node.nodeValue.trim() !== '') {
        node.nodeValue = ` ${newText} `;
      }
    });
  }

  // Force page reload to execute the Google Translate cookie change seamlessly
  window.location.reload();
};
