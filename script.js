/* ============================================================
   BATCH PYAAR ANALYTICS 2026 — script.js
   ============================================================ */

'use strict';

/* ============================================================
   DATA
   ============================================================ */

const TICKER_ITEMS = [
  "BREAKING: 36.36% of batch has someone to text when sad 💀",
  "UPDATE: Singles reportedly 'not looking' but also checking story views every 10 mins 👁️",
  "EXCLUSIVE: 3 people have studied together 7 times this week. Suspicious. 🔍",
  "ALERT: Shared AirPods spotted in library. Threat level: Couple 🎧",
  "SOURCES SAY: 'Just friends' is a statistical anomaly in this data set 📊",
  "CONFIRMED: Someone texted 'you up?' at 1:43am. Data noted. 🌙",
  "DEVELOPING: Two people 'accidentally' left their study group at the same time. Again. 🤝",
  "REPORT: Canteen couple index up 12% since last semester. Biryani diplomacy working. 🍛",
  "NOTICE: Single gang projected to remain strong through December exams. Solidarity. ✊",
  "FLASH: Someone replied in 0.3 seconds at 2am. We ran the analysis. 🚀",
  "CONFIRMED: Situationship Ambiguity Index at an all-time high of 94.7% 😤",
  "DEVELOPING: Two people have 'accidentally' taken the same route home 11 days in a row 🗺️",
  "JUST IN: The term 'we're just batchmates' deployed 47 times this week. Unconvincing. 📝",
  "ALERT: Someone changed their Instagram bio after a single conversation. Analysts alarmed. 🚨",
];

const BG_EMOJIS = ['❤️', '🌶️', '💫', '⚡', '🔥', '✨', '💥', '🌟', '🎯', '💀', '😤', '🤌'];
const FLOAT_EMOJIS = ['❤️', '💖', '☕', '🔥', '✨', '💘', '😍', '🫶', '💌', '🌶️', '💯', '😭'];

/* Multiple random alert responses so the button stays funny on repeat clicks */
const ALERT_RESPONSES = [
  {
    icon: '🚨',
    title: 'STATISTICALLY SIGNIFICANT\nFEELINGS DETECTED!',
    body: `Your vibe has been cross-referenced with batch pyaar data.<br><br>
      Result: <em>Emotionally Suspicious. 🔍</em><br>
      You searched for this data for a reason.<br><br>
      Love Probability Index: <em>Disturbingly High</em><br>
      Recommendation: <em>Delete their contact. Touch grass.</em><br>
      Alternate Recommendation: <em>Go get that chai. You know who.</em>`,
    close: 'NOTED. DEPLOYING FEELINGS.',
  },
  {
    icon: '📊',
    title: 'EMOTIONAL ANOMALY\nDETECTED IN THE DATA!',
    body: `Our algorithm has flagged your click as <em>suspicious.</em><br><br>
      Situationship Probability: <em>Alarmingly High</em><br>
      Ghost Rate: <em>Low (bad sign)</em><br>
      Soft Launch ETA: <em>2 weeks, 3 days</em><br><br>
      P.S. They also checked your story. <em>Twice.</em>`,
    close: 'SIR YES SIR. PROCEEDING.',
  },
  {
    icon: '🌶️',
    title: 'MEDIUM SPICY ALERT\nISSUED BY ANALYTICS DEPT.',
    body: `System has detected elevated heart rate proximity events.<br><br>
      Canteen Co-sittings: <em>Suspicious number</em><br>
      Shared Memes Sent: <em>Off the charts</em><br>
      Official Status: <em>It's Complicated (™)</em><br><br>
      Analyst note: <em>"Bhai, bas bol do."</em>`,
    close: 'I WILL THINK ABOUT IT.',
  },
  {
    icon: '☕',
    title: 'TAPRI THREAT LEVEL:\nELEVATED',
    body: `Cross-batch correlation analysis complete.<br><br>
      You have <em>chai chemistry</em> with at least one (1) person.<br>
      Study group sessions ending suspiciously late: <em>Noted.</em><br><br>
      Our recommendation: <em>Just go to the tapri already.</em><br>
      Research budget for excuses: <em>₹0. Zero. Nada.</em>`,
    close: 'FINE. I\'LL TEXT THEM.',
  },
  {
    icon: '😭',
    title: '2AM REELS INDEX\nBREACHED SAFE LIMITS',
    body: `Warning: You have entered the <em>Dangerous Feelings Zone.</em><br><br>
      Last seen their story: <em>4 minutes ago</em><br>
      Typed and deleted messages: <em>Statistically significant</em><br>
      Current status: <em>Chronically online, emotionally offline</em><br><br>
      Prescribed solution: <em>Sleep. Hydrate. Maybe confess.</em>`,
    close: 'DATA ACKNOWLEDGED. CRYING NOW.',
  },
];

/* ============================================================
   TICKER
   ============================================================ */

function buildTicker() {
  const inner = document.getElementById('tickerInner');
  if (!inner) return;

  let html = '';
  // Repeat twice for a seamless infinite scroll loop
  for (let r = 0; r < 2; r++) {
    TICKER_ITEMS.forEach(item => {
      html += `<span class="ticker-text">${item}</span><span class="ticker-sep">★</span>`;
    });
  }
  inner.innerHTML = html;
}

/* ============================================================
   FLOATING BACKGROUND STICKERS
   ============================================================ */

function buildStickerBg() {
  const bg = document.getElementById('stickerBg');
  if (!bg) return;

  for (let i = 0; i < 30; i++) {
    const el = document.createElement('span');
    el.textContent = BG_EMOJIS[Math.floor(Math.random() * BG_EMOJIS.length)];
    el.style.left            = Math.random() * 100 + '%';
    el.style.animationDuration = (10 + Math.random() * 15) + 's';
    el.style.animationDelay    = (Math.random() * 12) + 's';
    el.style.fontSize          = (1.5 + Math.random() * 1.5) + 'rem';
    bg.appendChild(el);
  }
}

/* ============================================================
   FLOATING RISING EMOJIS
   ============================================================ */

function spawnFloater() {
  const container = document.getElementById('floaters');
  if (!container) return;

  const el = document.createElement('div');
  el.className = 'floater';
  el.textContent = FLOAT_EMOJIS[Math.floor(Math.random() * FLOAT_EMOJIS.length)];
  el.style.left            = (5 + Math.random() * 90) + '%';
  el.style.fontSize        = (1 + Math.random() * 1.5) + 'rem';
  const dur = 5 + Math.random() * 6;
  el.style.animationDuration = dur + 's';
  el.style.animationDelay    = '0s';
  container.appendChild(el);
  setTimeout(() => el.remove(), dur * 1000 + 500);
}

/* ============================================================
   ALERT MODAL
   ============================================================ */

let alertIndex = 0;

function triggerAlert() {
  const response = ALERT_RESPONSES[alertIndex % ALERT_RESPONSES.length];
  alertIndex++;

  // Update modal content
  document.getElementById('alertIcon').textContent  = response.icon;
  document.getElementById('alertTitle').innerHTML   = response.title.replace('\n', '<br>');
  document.getElementById('alertBody').innerHTML    = response.body;
  document.getElementById('alertClose').textContent = response.close;

  // Force re-trigger the shake animation by removing and re-adding the class
  const box = document.getElementById('alertBox');
  box.style.animation = 'none';
  box.offsetHeight; // reflow
  box.style.animation = '';

  document.getElementById('alertOverlay').classList.add('show');
}

function closeAlert() {
  document.getElementById('alertOverlay').classList.remove('show');
}

/* ============================================================
   ANIMATE ON LOAD — progress bars, donut, bar chart
   ============================================================ */

function animateOnLoad() {
  setTimeout(() => {
    // Progress bars
    const fill1 = document.getElementById('progressFill1');
    const fill2 = document.getElementById('progressFill2');
    if (fill1) fill1.style.width = '36.36%';
    if (fill2) fill2.style.width = '63.64%';

    // Donut chart
    // Full circumference = 2 * π * r = 2 * 3.14159 * 54 ≈ 339.3
    const CIRCUMFERENCE = 339.3;
    const bookedOffset  = CIRCUMFERENCE - (0.3636 * CIRCUMFERENCE);

    const donutSingle = document.getElementById('donutSingle');
    const donutBooked = document.getElementById('donutBooked');
    if (donutSingle) donutSingle.style.strokeDashoffset = '0';
    if (donutBooked) donutBooked.style.strokeDashoffset = String(bookedOffset);

    // Bar chart (max display height = 100px total; proportional to percentage)
    const barBooked = document.getElementById('barBooked');
    const barSingle = document.getElementById('barSingle');
    if (barBooked) barBooked.style.height = '44px';  // ~36% of ~120px
    if (barSingle) barSingle.style.height = '76px';  // ~64% of ~120px
  }, 400);
}

/* ============================================================
   EVENT LISTENERS
   ============================================================ */

function bindEvents() {
  // CTA button
  const ctaBtn = document.getElementById('ctaBtn');
  if (ctaBtn) ctaBtn.addEventListener('click', triggerAlert);

  // Close modal by clicking the close button
  const alertClose = document.getElementById('alertClose');
  if (alertClose) alertClose.addEventListener('click', closeAlert);

  // Close modal by clicking the backdrop (but not the box itself)
  const alertOverlay = document.getElementById('alertOverlay');
  if (alertOverlay) {
    alertOverlay.addEventListener('click', (e) => {
      if (e.target === alertOverlay) closeAlert();
    });
  }

  // Close modal with Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAlert();
  });
}

/* ============================================================
   INIT
   ============================================================ */

function init() {
  buildTicker();
  buildStickerBg();
  animateOnLoad();
  bindEvents();

  // Spawn a floater immediately, then keep spawning
  spawnFloater();
  setInterval(spawnFloater, 700);
}

// Run after DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
