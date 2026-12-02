/**
 * websitemaker360.com - High-Ticket Broker Developer Agency Interactive Script
 * Handles Scarcity Countdown, Sticky Bars, AI Sprint Estimator, Project Filters,
 * Animated Impact Metrics, Comparison Matrix, Email Copy & WhatsApp Dispatch
 */

const AGENCY_EMAIL = 'info@websitemaker360.com';
const WHATSAPP_NUMBER = '447000000000';

document.addEventListener('DOMContentLoaded', () => {
  initCurrentYear();
  initCountdownTimer();
  initScrollBehaviors();
  initLiveVisitorCounter();
  initBrokerEstimator();
  initProjectFilters();
  initAnimatedCounters();
  initComparisonMatrix();
  initCopyEmail();
  initContactDispatch();
  initLiveCpaToast();
});

/* ===================================================================
   1. Footer Year Auto-Update
   =================================================================== */
function initCurrentYear() {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/* ===================================================================
   2. Dynamic Scarcity Countdown Timer (CPA Trigger)
   =================================================================== */
function initCountdownTimer() {
  const hoursEl = document.getElementById('cd-hours');
  const minutesEl = document.getElementById('cd-mins');
  const secondsEl = document.getElementById('cd-secs');
  if (!hoursEl || !minutesEl || !secondsEl) return;

  const STORAGE_KEY = 'wm360_sprint_deadline';
  let stored = Number(localStorage.getItem(STORAGE_KEY));
  let targetTime = stored > Date.now() ? stored : Date.now() + (4 * 3600 + 35 * 60 + 20) * 1000;
  localStorage.setItem(STORAGE_KEY, String(targetTime));

  function tick() {
    let diff = Math.max(0, Math.floor((targetTime - Date.now()) / 1000));
    if (diff <= 0) {
      targetTime = Date.now() + (3 * 3600 + 45 * 60) * 1000;
      localStorage.setItem(STORAGE_KEY, String(targetTime));
      diff = Math.floor((targetTime - Date.now()) / 1000);
    }

    const hrs = Math.floor(diff / 3600);
    const mins = Math.floor((diff % 3600) / 60);
    const secs = diff % 60;

    hoursEl.textContent = String(hrs).padStart(2, '0');
    minutesEl.textContent = String(mins).padStart(2, '0');
    secondsEl.textContent = String(secs).padStart(2, '0');
  }

  tick();
  setInterval(tick, 1000);
}

/* ===================================================================
   3. Navbar Scroll State & Mobile Sticky Bottom Action Bar
   =================================================================== */
function initScrollBehaviors() {
  const navbar = document.querySelector('.navbar-agency');
  const mobileBar = document.getElementById('mobileStickyBar');

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (navbar) {
      navbar.classList.toggle('scrolled', y > 40);
    }
    if (mobileBar) {
      mobileBar.classList.toggle('visible', y > 280);
    }
  }, { passive: true });
}

/* ===================================================================
   4. Live Visitor Counter
   =================================================================== */
function initLiveVisitorCounter() {
  const countEl = document.getElementById('liveVisitorCount');
  if (!countEl) return;

  let current = 18;
  setInterval(() => {
    const delta = Math.random() > 0.5 ? 1 : -1;
    current = Math.min(29, Math.max(12, current + delta));
    countEl.textContent = String(current);
  }, 7500);
}

/* ===================================================================
   5. Hero AI Sprint & ROI Estimator Console
   =================================================================== */
function initBrokerEstimator() {
  const tabBtns = document.querySelectorAll('#consoleTabs .console-tab-btn');
  const scopeOut = document.getElementById('estOutputScope');
  const timelineOut = document.getElementById('estOutputTimeline');
  const savingsOut = document.getElementById('estOutputSavings');
  const form = document.getElementById('brokerEstimatorForm');

  if (!tabBtns.length || !form) return;

  let selectedScope = 'Booking Engine';

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      tabBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      selectedScope = btn.dataset.scope || 'Booking Engine';
      if (scopeOut) scopeOut.textContent = selectedScope;
      if (timelineOut) timelineOut.textContent = btn.dataset.timeline || '3–5 Weeks';
      if (savingsOut) savingsOut.textContent = btn.dataset.savings || '45% Less Cost';
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const stack = document.getElementById('estStack')?.value || '';
    const aiLevel = document.getElementById('estAiLevel')?.value || '';
    const priority = document.getElementById('estPriority')?.value || '';

    const briefInput = document.getElementById('projectBrief');
    if (briefInput) {
      briefInput.value = `Sprint Blueprint: ${selectedScope} | Stack: ${stack} | AI: ${aiLevel} | Speed: ${priority}. Please send timeline & cost estimate.`;
    }

    const dispatchSection = document.getElementById('project-dispatch');
    if (dispatchSection) {
      dispatchSection.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        document.getElementById('clientName')?.focus();
      }, 450);
    }
  });
}

/* ===================================================================
   6. Live Projects Filter Pills
   =================================================================== */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('#projectFilters .filter-pill-btn');
  const cards = document.querySelectorAll('#projectsGrid .project-item');
  if (!filterBtns.length || !cards.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter || 'all';
      cards.forEach((card) => {
        const categories = (card.dataset.category || '').split(' ');
        const show = filter === 'all' || categories.includes(filter);
        card.classList.toggle('hidden-card', !show);
      });
    });
  });
}

/* ===================================================================
   7. Scroll-Triggered Animated Impact Counters
   =================================================================== */
function initAnimatedCounters() {
  const counters = document.querySelectorAll('.counter-val');
  if (!counters.length) return;

  const animateCounter = (el) => {
    const target = parseFloat(el.dataset.target || '0');
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const duration = 1200;
    const start = performance.now();

    function frame(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = target * eased;
      el.textContent = decimals > 0 ? value.toFixed(decimals) : String(Math.round(value));
      if (progress < 1) {
        requestAnimationFrame(frame);
      } else {
        el.textContent = decimals > 0 ? target.toFixed(decimals) : String(target);
      }
    }

    requestAnimationFrame(frame);
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.35 });

    counters.forEach((counter) => observer.observe(counter));
  } else {
    counters.forEach(animateCounter);
  }
}

/* ===================================================================
   8. Comparison Matrix Tab Switcher
   =================================================================== */
function initComparisonMatrix() {
  const tabs = document.querySelectorAll('#matrixTabs .console-tab-btn');
  if (!tabs.length) return;

  const matrixData = {
    booking: {
      legacyTime: '14 – 24 Weeks (Slow handoffs)',
      agencyTime: '2 – 5 Weeks (Less Time · Agile Sprints)',
      legacyCost: '$45,000 – $120,000+ Overhead',
      agencyCost: 'Up to 45% Less Cost (Lean Senior + AI)',
      legacyAi: 'Billed as expensive late add-on',
      agencyAi: 'Native LLM Concierge, Smart Search & Workflows',
      legacyCpa: 'Generic template, low mobile ROI',
      agencyCpa: 'Ultra-Aggressive CPA + High-Ticket Broker UX',
      legacyRel: 'State bugs & fragmented CSS',
      agencyRel: '-30% Bugs · +20% Productivity · 99.9% Uptime'
    },
    ai: {
      legacyTime: '12 – 20 Weeks R&D Delays',
      agencyTime: '2 – 4 Weeks Production AI Rollout',
      legacyCost: '$55,000+ Custom AI Retainers',
      agencyCost: 'Up to 50% Less Cost via Reusable AI Modules',
      legacyAi: 'Basic wrapper without workflow depth',
      agencyAi: 'Python + Node.js RAG Agents & Smart Pricing',
      legacyCpa: 'Disconnected chat widget',
      agencyCpa: 'Revenue-Driving AI Lead Qualification',
      legacyRel: 'Unpredictable state & latency',
      agencyRel: 'TypeScript + Redux Strict Reliability (99.9%)'
    },
    enterprise: {
      legacyTime: '6 – 9 Months Multi-Vendor Bloat',
      agencyTime: '4 – 7 Weeks Modular Enterprise Launch',
      legacyCost: '$80,000 – $200,000 Agency Markup',
      agencyCost: '40%+ Lower Burn with Senior Squads',
      legacyAi: 'Manual workflows & legacy bottlenecks',
      agencyAi: 'End-to-End Automated Ops & AI Analytics',
      legacyCpa: 'Slow pages hurting paid acquisition',
      agencyCpa: 'Bootstrap 5 + Next.js Sub-Second Conversion',
      legacyRel: 'Frequent downtime under peak traffic',
      agencyRel: '55+ Proven Launches · 15+ Sites Managed'
    }
  };

  const els = {
    legacyTime: document.getElementById('cmpLegacyTime'),
    agencyTime: document.getElementById('cmpAgencyTime'),
    legacyCost: document.getElementById('cmpLegacyCost'),
    agencyCost: document.getElementById('cmpAgencyCost'),
    legacyAi: document.getElementById('cmpLegacyAi'),
    agencyAi: document.getElementById('cmpAgencyAi'),
    legacyCpa: document.getElementById('cmpLegacyCpa'),
    agencyCpa: document.getElementById('cmpAgencyCpa'),
    legacyRel: document.getElementById('cmpLegacyRel'),
    agencyRel: document.getElementById('cmpAgencyRel')
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');

      const data = matrixData[tab.dataset.matrix || 'booking'];
      if (!data) return;

      Object.keys(els).forEach((key) => {
        if (els[key]) els[key].textContent = data[key];
      });
    });
  });
}

/* ===================================================================
   9. One-Click Copy Agency Email (info@websitemaker360.com)
   =================================================================== */
function initCopyEmail() {
  const copyBtn = document.getElementById('copyEmailBtn');
  if (!copyBtn) return;

  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(AGENCY_EMAIL);
      const original = copyBtn.innerHTML;
      copyBtn.innerHTML = '<i class="fa-solid fa-check"></i><span>Copied!</span>';
      setTimeout(() => {
        copyBtn.innerHTML = original;
      }, 2200);
    } catch {
      window.location.href = `mailto:${AGENCY_EMAIL}`;
    }
  });
}

/* ===================================================================
   10. Contact Form -> Email & WhatsApp Dispatch
   =================================================================== */
function initContactDispatch() {
  const form = document.getElementById('agencyContactForm');
  const waBtn = document.getElementById('dispatchWhatsappBtn');
  const feedback = document.getElementById('formFeedback');
  if (!form) return;

  function collectFormPayload() {
    const name = document.getElementById('clientName')?.value.trim() || 'Prospective Client';
    const email = document.getElementById('clientEmail')?.value.trim() || '';
    const type = document.getElementById('projectType')?.value || '';
    const stack = document.getElementById('techPref')?.value || '';
    const brief = document.getElementById('projectBrief')?.value.trim() || '';
    return { name, email, type, stack, brief };
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const { name, email, type, stack, brief } = collectFormPayload();

    const subject = encodeURIComponent(`[websitemaker360.com Inquiry] ${type} — ${name}`);
    const body = encodeURIComponent(
      `Name/Company: ${name}\nReply Email: ${email}\nProject Type: ${type}\nPreferred Stack: ${stack}\n\nProject Brief:\n${brief}\n`
    );

    if (feedback) {
      feedback.textContent = `Opening your email client to send directly to ${AGENCY_EMAIL}...`;
      feedback.classList.remove('d-none');
    }

    window.location.href = `mailto:${AGENCY_EMAIL}?subject=${subject}&body=${body}`;
  });

  if (waBtn) {
    waBtn.addEventListener('click', () => {
      const { name, email, type, stack, brief } = collectFormPayload();
      const msg = encodeURIComponent(
        `Hello websitemaker360.com! My name is ${name}${email ? ` (${email})` : ''}.\nProject: ${type}\nStack: ${stack}\nDetails: ${brief || 'Looking to build a modern high-converting web app in less time & cost.'}`
      );
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank', 'noopener,noreferrer');
    });
  }
}

/* ===================================================================
   11. Adaptive Live CPA Social Proof Toast
   =================================================================== */
function initLiveCpaToast() {
  const toastEl = document.getElementById('cpaLiveToast');
  if (!toastEl) return;

  const titleEl = document.getElementById('toastGuest');
  const actionEl = document.getElementById('toastAction');
  const timeEl = document.getElementById('toastTime');

  const events = [
    {
      title: 'Enterprise Booking Engine',
      action: 'Deployed dubaibooker.com — High-Ticket CPA Funnel',
      time: 'Live Production • 99.9% Uptime'
    },
    {
      title: 'Yacht Charter Platform',
      action: 'Launched elemaryachts.com — Fleet & Instant Quotes',
      time: 'Live Production • Mobile-First Speed'
    },
    {
      title: 'Institutional Capital Portal',
      action: 'Shipped dynamiscapitalgroup.com in Less Time & Cost',
      time: 'Verified Build • -30% State Bugs'
    },
    {
      title: 'Executive Transfer Engine',
      action: 'Scaling eliteclasstransfers.com with AI Routing',
      time: 'Live Production • +20% Productivity'
    }
  ];

  let idx = 0;

  function showNextToast() {
    const item = events[idx % events.length];
    if (titleEl) titleEl.textContent = item.title;
    if (actionEl) actionEl.textContent = item.action;
    if (timeEl) timeEl.textContent = item.time;

    toastEl.classList.add('show');
    setTimeout(() => {
      toastEl.classList.remove('show');
    }, 5200);

    idx += 1;
  }

  setTimeout(() => {
    showNextToast();
    setInterval(showNextToast, 14000);
  }, 3500);
}
