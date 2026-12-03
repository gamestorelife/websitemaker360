/**
 * websitemaker360.com - Interactive Studio Script
 * Handles Navbar Scroll State, Sticky Mobile Bar, Scope Planner,
 * Case-Study Category Filters, Email Copy & WhatsApp/Email Dispatch
 */

const AGENCY_EMAIL = 'info@websitemaker360.com';
const WHATSAPP_NUMBER = '447000000000';

document.addEventListener('DOMContentLoaded', () => {
  initCurrentYear();
  initScrollBehaviors();
  initScopePlanner();
  initProjectFilters();
  initCopyEmail();
  initContactDispatch();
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
   2. Navbar Scroll State & Mobile Sticky Bottom Action Bar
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
   3. Interactive Project Scope & Budget Planner
   =================================================================== */
function initScopePlanner() {
  const tabBtns = document.querySelectorAll('#consoleTabs .console-tab-btn');
  const scopeOut = document.getElementById('estOutputScope');
  const timelineOut = document.getElementById('estOutputTimeline');
  const priceOut = document.getElementById('estOutputSavings');
  const form = document.getElementById('brokerEstimatorForm');

  if (!tabBtns.length || !form) return;

  let selectedScope = 'Conversion-Focused Booking Funnel';

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      tabBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      selectedScope = btn.dataset.scope || 'Conversion-Focused Booking Funnel';
      if (scopeOut) scopeOut.textContent = selectedScope;
      if (timelineOut) timelineOut.textContent = btn.dataset.timeline || '1–2 Weeks';
      if (priceOut) priceOut.textContent = btn.dataset.price || 'Starting at $1,500';
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const stack = document.getElementById('estStack')?.value || '';
    const aiLevel = document.getElementById('estAiLevel')?.value || '';
    const engagement = document.getElementById('estPriority')?.value || '';

    const briefInput = document.getElementById('projectBrief');
    if (briefInput) {
      briefInput.value = `Scope: ${selectedScope} | Stack: ${stack} | AI: ${aiLevel} | Engagement: ${engagement}. Please share a milestone breakdown and timeline.`;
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
   4. Live Projects Filter Pills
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
   5. One-Click Copy Studio Email (info@websitemaker360.com)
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
   6. Contact Form -> Email & WhatsApp Dispatch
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
      `Name/Company: ${name}\nReply Email: ${email}\nProject Scope: ${type}\nPreferred Stack: ${stack}\n\nProject Brief:\n${brief}\n`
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
        `Hello websitemaker360.com! My name is ${name}${email ? ` (${email})` : ''}.\nScope: ${type}\nStack: ${stack}\nDetails: ${brief || 'Looking to discuss a new web app or booking funnel project.'}`
      );
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank', 'noopener,noreferrer');
    });
  }
}
