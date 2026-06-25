/* ============================================================
   PEGASUS KML RCM — Main JavaScript
   Enterprise Healthcare Website
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileNavbar();
  initBackToTop();
  initNavbarAutoHide();
  initScrollReveal();
  initFAQ();
  initFAQModern();
  initCounters();
  initSpecTabs();
  initMcSpecTabs();
  initMaTypesTabs();
  initCostSavingsAnim();
  initActiveNavLink();
  initContactForm();
});

/* ----- Desktop Navbar Scroll Effect Only ----- */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }, { passive: true });
}

/* ----- Mobile/Tablet Navbar ----- */
function initMobileNavbar() {
  const toggle = document.querySelector('.mobile-navbar-toggle');
  const menu = document.querySelector('.mobile-menu');
  if (!toggle || !menu) return;

  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('open');
    toggle.classList.toggle('active');
    toggle.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close all dropdowns when a link is clicked
  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('open');
      toggle.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      // Close any open sub-menus
      menu.querySelectorAll('.mobile-menu-dropdown.active').forEach(d => {
        d.classList.remove('active');
      });
    });
  });

  // Mobile: accordion for Services
  const dropdowns = menu.querySelectorAll('.mobile-menu-dropdown');
  dropdowns.forEach(dropdown => {
    const header = dropdown.querySelector('.mobile-menu-dropdown-header');
    if (!header) return;

    header.addEventListener('click', () => {
      const wasActive = dropdown.classList.contains('active');
      // Close sibling dropdowns
      dropdowns.forEach(d => d.classList.remove('active'));
      if (!wasActive) dropdown.classList.add('active');
    });
  });
}

/* ----- Scroll Reveal ----- */
function initScrollReveal() {
  const revealTypes = [
    { selector: '.reveal', threshold: 0.1 },
    { selector: '.reveal-stagger', threshold: 0.1 },
    { selector: '.reveal-sequential', threshold: 0.1 },
    { selector: '.reveal-scale', threshold: 0.1 }
  ];

  revealTypes.forEach(({ selector, threshold }) => {
    const els = document.querySelectorAll(selector);
    if (els.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold, rootMargin: '0px 0px -40px 0px' });

    els.forEach(el => observer.observe(el));
  });
}

/* ----- FAQ Accordion ----- */
function initFAQ() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');

    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all
      faqItems.forEach(other => {
        other.classList.remove('active');
        other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });

      // Open clicked
      if (!isActive) {
        item.classList.add('active');
        question.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* ----- Active Nav Link ----- */
function initActiveNavLink() {
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';

  document.querySelectorAll('.navbar-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath) {
      link.classList.add('active');
    }
  });

  // Also highlight mobile menu links
  document.querySelectorAll('.mobile-menu-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath) {
      link.classList.add('active');
    }
  });
}

/* ----- FAQ Modern Accordion ----- */
function initFAQModern() {
  const items = document.querySelectorAll('.faq-item-modern');

  items.forEach(item => {
    const toggle = item.querySelector('.faq-toggle');
    if (!toggle) return;

    toggle.addEventListener('click', () => {
      const isExpanded = item.classList.contains('expanded');

      // Close all
      items.forEach(other => {
        other.classList.remove('expanded');
        other.classList.add('collapsed');
        other.querySelector('.faq-toggle')?.setAttribute('aria-expanded', 'false');
      });

      // Open clicked
      if (!isExpanded) {
        item.classList.add('expanded');
        item.classList.remove('collapsed');
        toggle.setAttribute('aria-expanded', 'true');
      } else {
        item.classList.add('collapsed');
      }
    });
  });
}

/* ----- Animated Counters ----- */
function initCounters() {
  const counters = document.querySelectorAll('.counter');

  if (counters.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = parseFloat(counter.dataset.target);
        const suffix = counter.dataset.suffix || '';
        const duration = 2000;
        const startTime = performance.now();
        const isDecimal = target % 1 !== 0;

        function update(currentTime) {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          // Ease out cubic
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = eased * target;

          if (isDecimal) {
            counter.textContent = current.toFixed(1) + suffix;
          } else {
            counter.textContent = Math.floor(current) + suffix;
          }

          if (progress < 1) {
            requestAnimationFrame(update);
          } else {
            counter.textContent = (isDecimal ? target.toFixed(1) : Math.round(target)) + suffix;
          }
        }

        requestAnimationFrame(update);
        observer.unobserve(counter);
      }
    });
  }, { threshold: 0.3 });

  counters.forEach(c => observer.observe(c));
}

/* ----- Interactive Specialty Selector ----- */
function initSpecTabs() {
  const selectors = document.querySelectorAll('.spec-selector');
  const panel = document.getElementById('specContentPanel');
  if (!selectors.length || !panel) return;

  const specData = [
    {
      icon: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>',
      title: 'Cardiology',
      desc: 'Interventional, diagnostic, and electrophysiology coding with dedicated cardiology-certified coders who understand the nuances of cardiac procedures, from echocardiograms to complex bypass surgeries.',
      benefits: ['Cardiology-certified coding specialists', '99.7% coding accuracy rate', '48-hour claims turnaround']
    },
    {
      icon: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="7" cy="5" r="2.5"/><circle cx="17" cy="5" r="2.5"/><circle cx="7" cy="19" r="2.5"/><circle cx="17" cy="19" r="2.5"/><rect x="7" y="5" width="10" height="14" rx="3"/></svg>',
      title: 'Orthopedics',
      desc: 'Comprehensive orthopedic coding covering sports medicine, joint replacement, spine surgery, and fracture care. Our certified coders stay current with evolving coding guidelines for the latest surgical techniques.',
      benefits: ['Orthopedic-specific coding expertise', 'Joint replacement and spine coding', 'Sports medicine and fracture care']
    },
    {
      icon: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v4"/><path d="M12 18v4"/><path d="M2 12h4"/><path d="M18 12h4"/><circle cx="12" cy="12" r="4"/></svg>',
      title: 'Radiology',
      desc: 'Expertise in diagnostic imaging, interventional radiology, MRI, CT, ultrasound, and nuclear medicine coding and billing. Deep understanding of the latest imaging technology codes and modifiers.',
      benefits: ['Diagnostic and interventional radiology', 'MRI, CT, ultrasound coding', 'Nuclear medicine expertise']
    },
    {
      icon: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.5-1.5 2.5-4 2.5-6A7.5 7.5 0 0 0 9 9c0 2 1 4.5 2.5 6"/><path d="M12 22v-6"/><path d="M6 22h12"/></svg>',
      title: 'Primary Care',
      desc: 'Family medicine, internal medicine, and pediatric coding with focus on value-based care models, preventative services, and chronic care management coding for optimal reimbursement.',
      benefits: ['Family and internal medicine coding', 'Pediatric and adolescent care', 'Value-based care optimization']
    },
    {
      icon: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2v20"/><path d="M18 2v20"/><path d="M6 12h12"/><path d="M6 6h12"/><path d="M6 18h12"/><path d="M2 6h20"/><path d="M2 18h20"/></svg>',
      title: 'Gastroenterology',
      desc: 'Endoscopy, colonoscopy, and hepatology coding with GI-specific compliance expertise. Our coders are experts in the complex coding requirements for gastrointestinal procedures and diagnostics.',
      benefits: ['Endoscopy and colonoscopy coding', 'GI-specific compliance expertise', 'Hepatology and pancreatic coding']
    },
    {
      icon: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4a4 4 0 0 1 3.5 2"/><path d="M12 4a4 4 0 0 0-3.5 2"/><path d="M8.5 10a3.5 3.5 0 0 1 7 0"/><path d="M8.5 14a3.5 3.5 0 0 1 7 0"/><path d="M10 20h4"/><path d="M12 14v6"/></svg>',
      title: 'Neurology',
      desc: 'Stroke, epilepsy, movement disorders, and neuromuscular coding and billing with specialized knowledge of neurology-specific evaluation and management coding requirements.',
      benefits: ['Stroke and epilepsy coding', 'Movement disorder expertise', 'Neurology E/M coding']
    }
  ];

  const iconEl = document.getElementById('specIcon');
  const titleEl = document.getElementById('specTitle');
  const descEl = document.getElementById('specDesc');
  const benefitsEl = document.getElementById('specBenefits');

  function updateSpec(index) {
    const data = specData[index];
    if (!data) return;
    panel.style.opacity = '0.5';
    panel.style.transform = 'translateY(4px)';
    setTimeout(() => {
      iconEl.innerHTML = data.icon;
      titleEl.textContent = data.title;
      descEl.textContent = data.desc;
      benefitsEl.innerHTML = data.benefits.map(b =>
        `<div class="spec-benefit">
          <div class="spec-benefit-check">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <span>${b}</span>
        </div>`
      ).join('');
      panel.style.opacity = '1';
      panel.style.transform = 'translateY(0)';
    }, 150);
  }

  selectors.forEach(btn => {
    btn.addEventListener('click', () => {
      selectors.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      updateSpec(parseInt(btn.dataset.spec));
    });
  });

  updateSpec(0);
}

/* ----- Cost Savings Count-Up ----- */
function initCostSavingsAnim() {
  const card = document.getElementById('savingsCard');
  const num = document.getElementById('savingsNumber');
  if (!card || !num) return;

  let counted = false;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !counted) {
        counted = true;
        const raw = num.textContent;
        const target = parseInt(raw.replace(/[$,]/g, ''));
        if (!target) return;
        const duration = 1500;
        const start = performance.now();
        function countUp(now) {
          const elapsed = now - start;
          const p = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          num.textContent = '$' + Math.round(eased * target).toLocaleString();
          if (p < 1) requestAnimationFrame(countUp);
        }
        requestAnimationFrame(countUp);
        obs.unobserve(card);
      }
    });
  }, { threshold: 0.5 });
  obs.observe(card);
}

/* ----- Medical Coding Page Specialty Tabs ----- */
function initMcSpecTabs() {
  const selectors = document.querySelectorAll('.mc-spec-btn');
  const panel = document.getElementById('mcSpecPanel');
  if (!selectors.length || !panel) return;

  const mcSpecData = [
    {
      icon: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>',
      title: 'Cardiology',
      desc: 'Interventional, diagnostic, and electrophysiology coding with dedicated cardiology-certified coders who understand the nuances of cardiac procedures, from echocardiograms to complex bypass surgeries.',
      details: ['Interventional, diagnostic, and device codes', 'Echocardiogram and stress test coding', 'Compliance-focused modifier application']
    },
    {
      icon: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="7" cy="5" r="2.5"/><circle cx="17" cy="5" r="2.5"/><circle cx="7" cy="19" r="2.5"/><circle cx="17" cy="19" r="2.5"/><rect x="7" y="5" width="10" height="14" rx="3"/></svg>',
      title: 'Orthopedics',
      desc: 'Comprehensive orthopedic coding covering sports medicine, joint replacement, spine surgery, and fracture care. Certified coders stay current with evolving guidelines for the latest surgical techniques.',
      details: ['Surgical and fracture care coding', 'Joint replacement and spine codes', 'Sports medicine and arthroscopy']
    },
    {
      icon: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v4"/><path d="M12 18v4"/><path d="M2 12h4"/><path d="M18 12h4"/><circle cx="12" cy="12" r="4"/></svg>',
      title: 'Radiology',
      desc: 'Expertise in diagnostic imaging, interventional radiology, MRI, CT, ultrasound, and nuclear medicine coding. Deep understanding of imaging technology codes, contrast materials, and supervision modifiers.',
      details: ['Diagnostic and interventional radiology', 'MRI, CT, and ultrasound coding', 'Modifier 26 and TC application']
    },
    {
      icon: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.5-1.5 2.5-4 2.5-6A7.5 7.5 0 0 0 9 9c0 2 1 4.5 2.5 6"/><path d="M12 22v-6"/><path d="M6 22h12"/></svg>',
      title: 'Primary Care',
      desc: 'Family medicine, internal medicine, and pediatric coding with focus on preventative services, chronic care management, and E/M coding for optimal documentation accuracy.',
      details: ['Family and internal medicine coding', 'Preventative service and wellness', 'Chronic care management codes']
    },
    {
      icon: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2v20"/><path d="M18 2v20"/><path d="M6 12h12"/><path d="M6 6h12"/><path d="M6 18h12"/><path d="M2 6h20"/><path d="M2 18h20"/></svg>',
      title: 'Gastroenterology',
      desc: 'Endoscopy, colonoscopy, and hepatology coding with GI-specific compliance expertise. Expert handling of complex coding requirements for gastrointestinal procedures and diagnostics.',
      details: ['Endoscopy and colonoscopy coding', 'GI-specific compliance expertise', 'Hepatology and pancreatic coding']
    },
    {
      icon: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4a4 4 0 0 1 3.5 2"/><path d="M12 4a4 4 0 0 0-3.5 2"/><path d="M8.5 10a3.5 3.5 0 0 1 7 0"/><path d="M8.5 14a3.5 3.5 0 0 1 7 0"/><path d="M10 20h4"/><path d="M12 14v6"/></svg>',
      title: 'Neurology',
      desc: 'Stroke, epilepsy, movement disorders, and neuromuscular coding with specialized knowledge of neurology-specific E/M coding requirements and diagnostic testing procedures.',
      details: ['Stroke and epilepsy coding', 'Movement disorder expertise', 'Neurology E/M and testing codes']
    }
  ];

  const iconEl = document.getElementById('mcSpecIcon');
  const titleEl = document.getElementById('mcSpecTitle');
  const descEl = document.getElementById('mcSpecDesc');
  const detailsEl = document.getElementById('mcSpecDetails');

  function updateMcSpec(index) {
    const data = mcSpecData[index];
    if (!data) return;
    panel.style.opacity = '0.5';
    panel.style.transform = 'translateY(4px)';
    setTimeout(() => {
      iconEl.innerHTML = data.icon;
      titleEl.textContent = data.title;
      descEl.textContent = data.desc;
      detailsEl.innerHTML = data.details.map(d =>
        `<div class="mc-spec-detail">
          <div class="mc-spec-detail-check">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <span>${d}</span>
        </div>`
      ).join('');
      panel.style.opacity = '1';
      panel.style.transform = 'translateY(0)';
    }, 150);
  }

  selectors.forEach(btn => {
    btn.addEventListener('click', () => {
      selectors.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      updateMcSpec(parseInt(btn.dataset.spec));
    });
  });

  updateMcSpec(0);
}

/* ----- Medical Audit Types Tabs ----- */
function initMaTypesTabs() {
  const selectors = document.querySelectorAll('.ma-types-btn');
  const panel = document.getElementById('maTypesPanel');
  if (!selectors.length || !panel) return;

  const maTypesData = [
    {
      icon: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
      title: 'Internal Audit',
      desc: 'Proactive internal audit program designed to identify compliance gaps and improve operational processes before external review.',
      details: ['Identify risks before external audits', 'Improve documentation quality', 'Strengthen compliance posture']
    },
    {
      icon: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/></svg>',
      title: 'External Audit',
      desc: 'Independent third-party compliance review that provides objective assessment of coding accuracy, documentation quality, and regulatory adherence.',
      details: ['Objective compliance assessment', 'Independent coding validation', 'Regulatory alignment review']
    },
    {
      icon: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
      title: 'Prospective Audit',
      desc: 'Pre-submission accuracy verification that catches coding and documentation issues before claims are submitted to payers.',
      details: ['Pre-submission error detection', 'Real-time coding validation', 'Reduced claim rejection rates']
    },
    {
      icon: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 12l2 2 4-4"/><path d="M21 12a9 9 0 11-6.5-8.7"/></svg>',
      title: 'Retrospective Audit',
      desc: 'Historical claims and coding review that identifies patterns, recurring issues, and opportunities for systematic process improvement.',
      details: ['Historical pattern analysis', 'Recurring issue identification', 'Systematic process improvement']
    },
    {
      icon: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>',
      title: 'Comprehensive Audit',
      desc: 'Full revenue cycle compliance review covering coding, documentation, billing, and operational processes from end to end.',
      details: ['End-to-end compliance review', 'Full revenue cycle analysis', 'Complete risk assessment']
    }
  ];

  const iconEl = document.getElementById('maTypesIcon');
  const titleEl = document.getElementById('maTypesTitle');
  const descEl = document.getElementById('maTypesDesc');
  const detailsEl = document.getElementById('maTypesDetails');

  function updateMaType(index) {
    const data = maTypesData[index];
    if (!data) return;
    panel.style.opacity = '0.5';
    panel.style.transform = 'translateY(4px)';
    setTimeout(() => {
      iconEl.innerHTML = data.icon;
      titleEl.textContent = data.title;
      descEl.textContent = data.desc;
      detailsEl.innerHTML = data.details.map(d =>
        `<div class="ma-types-detail">
          <div class="ma-types-detail-check">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <span>${d}</span>
        </div>`
      ).join('');
      panel.style.opacity = '1';
      panel.style.transform = 'translateY(0)';
    }, 150);
  }

  selectors.forEach(btn => {
    btn.addEventListener('click', () => {
      selectors.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      updateMaType(parseInt(btn.dataset.type));
    });
  });

  updateMaType(0);
}

/* ----- Back to Top Button ----- */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ----- Navbar Auto-Hide on Scroll ----- */
function initNavbarAutoHide() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;

  let lastScrollY = window.scrollY;
  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const currentScrollY = window.scrollY;
        const navLinks = navbar.querySelector('.navbar-links');
        const isMobileMenuOpen = navLinks?.classList.contains('open');

        // Don't hide when mobile menu is open — transform would break fixed-position children
        if (isMobileMenuOpen) {
          navbar.classList.remove('hidden');
        } else if (currentScrollY > 120) {
          if (currentScrollY > lastScrollY) {
            navbar.classList.add('hidden');
          } else {
            navbar.classList.remove('hidden');
          }
        } else {
          navbar.classList.remove('hidden');
        }

        lastScrollY = currentScrollY;
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

/* ----- Contact Form — FormSubmit ----- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const submitBtn = document.getElementById('submitBtn');
  const submitBtnText = submitBtn?.querySelector('.btn-text');
  const notification = document.getElementById('formNotification');
  const emailInput = document.getElementById('email');
  const emailError = document.getElementById('emailError');

  // Email validation regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Real-time email validation
  if (emailInput && emailError) {
    emailInput.addEventListener('input', () => {
      const value = emailInput.value.trim();
      if (value.length === 0) {
        emailInput.classList.remove('error', 'valid');
        emailError.classList.remove('visible');
      } else if (emailRegex.test(value)) {
        emailInput.classList.remove('error');
        emailInput.classList.add('valid');
        emailError.classList.remove('visible');
      } else {
        emailInput.classList.remove('valid');
        emailInput.classList.add('error');
        emailError.classList.add('visible');
      }
    });
  }

  function validateField(id) {
    const el = document.getElementById(id);
    if (!el) return true;
    const value = el.value.trim();
    if (value.length === 0) {
      el.classList.add('error');
      el.classList.remove('valid');
      return false;
    }
    if (id === 'email') {
      if (!emailRegex.test(value)) {
        el.classList.add('error');
        el.classList.remove('valid');
        return false;
      }
    }
    el.classList.remove('error');
    el.classList.add('valid');
    return true;
  }

  function clearFieldErrors() {
    document.querySelectorAll('.form-input.error, .form-select.error, .form-textarea.error')
      .forEach(el => el.classList.remove('error'));
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    notification.className = 'form-notification';
    notification.textContent = '';
    clearFieldErrors();

    const nameValid = validateField('name');
    const emailValid = validateField('email');
    const interestValid = validateField('interest');
    const messageValid = validateField('message');

    if (!nameValid || !emailValid || !interestValid || !messageValid) {
      const firstError = form.querySelector('.error');
      if (firstError) firstError.focus({ preventScroll: true });
      return;
    }

    submitBtn.classList.add('loading');
    submitBtn.disabled = true;
    if (submitBtnText) submitBtnText.textContent = 'Submitting...';

    // Build JSON payload from form fields (exclude botcheck/honeypot)
    const payload = {};
    const fields = ['name', 'email', 'phone', 'practice_name', 'interest', 'message'];
    fields.forEach(f => {
      const el = form.querySelector(`[name="${f}"]`);
      if (el) payload[f] = el.value.trim();
    });

    try {
      const response = await fetch('https://formsubmit.co/ajax/moeenakhtar300@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (data.success) {
        notification.className = 'form-notification success';
        notification.textContent = 'Thank you. Your request has been submitted successfully. A Pegasus KML specialist will contact you shortly.';
        form.reset();
        document.querySelectorAll('.form-input.valid, .form-select.valid, .form-textarea.valid')
          .forEach(el => el.classList.remove('valid'));
      } else {
        throw new Error(data.message || 'Submission failed');
      }
    } catch (err) {
      notification.className = 'form-notification error';
      notification.textContent = 'Something went wrong. Please try again later.';
    } finally {
      submitBtn.classList.remove('loading');
      submitBtn.disabled = false;
      if (submitBtnText) submitBtnText.textContent = 'Submit Request';
    }
  });
}

/* ----- Smooth Scroll for Anchor Links ----- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href');
    if (targetId === '#') return;

    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      const navbarHeight = document.querySelector('.navbar')?.offsetHeight || 80;
      const targetPosition = target.getBoundingClientRect().top + window.scrollY - navbarHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});
