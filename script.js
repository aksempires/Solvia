/* SOLVIA — Dynamic CMS Renderer, Search, EMI Calculator, Checklist & EN/HI (v1) */
(function () {
  'use strict';

  var STORAGE_KEY = 'solvia_cms_data_v1';
  var currentLang = 'en';
  var activeCategory = 'all';

  var I18N = {
    en: {
      navServices: 'Services', navAbout: 'About Us', navEmi: 'EMI Planner',
      navDocs: 'Documents', navTeam: 'Our Team', navUnits: 'Our Units', navContact: 'Contact',
      btnBookService: 'Book Service', heroExplore: 'Explore Services', heroChecklist: 'Document Checklist',
      kickerPortfolio: 'COMPLETE SERVICE PORTFOLIO'
    },
    hi: {
      navServices: 'सेवाएँ', navAbout: 'हमारे बारे में', navEmi: 'EMI कैलकुलेटर',
      navDocs: 'दस्तावेज़ सूची', navTeam: 'हमारी टीम', navUnits: 'हमारी इकाइयाँ', navContact: 'संपर्क',
      btnBookService: 'सेवा बुक करें', heroExplore: 'सभी सेवाएँ देखें', heroChecklist: 'दस्तावेज़ चेकलिस्ट',
      kickerPortfolio: 'संपूर्ण सेवा पोर्टफोलियो'
    }
  };

  var DEFAULT_DATA = {
    updatedAt: 0,
    brand: {
      name: 'SOLVIA',
      subtitle: 'ONLINE • FINANCE • SERVICES',
      logo: 'assets/solvia-logo.png',
      headerCtaText: 'Book Service',
      headerCtaLink: '#contact'
    },
    menu: [
      { label: 'Services', href: '#services', visible: true },
      { label: 'About Us', href: '#about', visible: true },
      { label: 'EMI Planner', href: '#emi', visible: true },
      { label: 'Documents', href: '#checklist', visible: true },
      { label: 'Our Team', href: '#team', visible: true },
      { label: 'Our Units', href: '#units', visible: true },
      { label: 'Contact', href: '#contact', visible: true }
    ],
    hero: {
      kicker: 'AKS ENTERPRISES • AN AKS EMPIRE VENTURE',
      titleLine1: 'Smart Digital,',
      titleLine2: 'Finance &',
      titleHighlight: 'Online Hub.',
      description: 'Your trusted one-stop center in Govindgarh, Rewa (M.P.) for MPOnline, CSC, PAN & Passport, Banking, Insurance, Loans, Travel Booking, and Website Solutions.',
      primaryBtnText: 'Explore Services',
      primaryBtnLink: '#services',
      secondaryBtnText: 'Document Checklist',
      secondaryBtnLink: '#checklist',
      mainImage: 'assets/solvia-logo.png',
      cardBadge: 'FLAGSHIP SERVICE HUB',
      cardFoot: 'Open • Govindgarh, Rewa (M.P.)',
      metrics: [
        { val: '50+', label: 'Digital Services' },
        { val: 'Instant', label: 'e-KYC & Support' },
        { val: 'Govindgarh', label: 'Rewa, M.P.' }
      ]
    },
    servicesSection: {
      kicker: 'COMPLETE SERVICE PORTFOLIO',
      titlePlain: 'All Online, Finance &',
      titleEm: 'Digital Services',
      description: 'Search any service, verify required documents in one tap, or send an instant booking request on WhatsApp.'
    },
    services: [
      { id: 'mponline', category: 'MPOnline & CSC', tag: 'MPONLINE & CSC', title: 'Government Portals & Certificates', description: 'Income, Caste, Domicile certificates, Samagra ID, Sambal Card, and online job/exam forms.', icon: '📄', image: '', checklistId: 'certificates' },
      { id: 'pan', category: 'MPOnline & CSC', tag: 'IDENTITY & KYC', title: 'PAN Card, Voter ID & Passport', description: 'New PAN card, instant correction, e-KYC update, Voter ID, and Passport appointments.', icon: '🪪', image: '', checklistId: 'pan' },
      { id: 'banking', category: 'Banking & Finance', tag: 'BANKING & AEPS', title: 'AEPS Cash, Money Transfer & Bills', description: 'Aadhaar cash withdrawal, instant domestic money transfer, electricity, FASTag & utility bill payments.', icon: '🏦', image: '', checklistId: 'banking' },
      { id: 'insurance', category: 'Insurance & Loans', tag: 'INSURANCE', title: 'Vehicle, Health & Life Insurance', description: 'Instant 2-wheeler & 4-wheeler renewal with PDF policy, plus family health and term protection.', icon: '🛡️', image: '', checklistId: 'insurance' },
      { id: 'loans', category: 'Insurance & Loans', tag: 'LOANS & CREDIT', title: 'Personal, Business & Mudra Loans', description: 'Complete eligibility check, documentation assistance, and transparent EMI planning for quick approval.', icon: '💼', image: '', checklistId: 'loan' },
      { id: 'travel', category: 'Travel & Digital', tag: 'TRAVEL DESK', title: 'Train, Flight & Cab Booking', description: 'IRCTC rail tickets, flight booking, hotel reservations, and SAFAR intercity taxi dispatch.', icon: '✈️', image: '', checklistId: 'travel' },
      { id: 'webdev', category: 'Website & App Dev', tag: 'DIGITAL GROWTH', title: 'Business Website, QR Menu & MSME', description: 'Udyam MSME registration, Google Business setup, QR ordering menus, and custom websites via Kreon.', icon: '💻', image: '', checklistId: 'msme' }
    ],
    about: {
      enabled: true,
      kicker: 'ABOUT SOLVIA',
      titlePlain: 'One Reliable Counter.',
      titleEm: 'Zero Hassle.',
      description1: 'SOLVIA is the flagship digital and financial service center of AKS Enterprises, operating under the AKS Empire umbrella in Govindgarh, District Rewa (Madhya Pradesh).',
      description2: 'Whether it is government certificates, PAN/Passport applications, insurance renewals, business loans, or custom websites — we deliver fast turnaround with clear fees and personal guidance.',
      image: 'assets/solvia-logo.png',
      highlights: [
        { title: 'Authorized Desk', text: 'MPOnline, CSC & financial support' },
        { title: 'Fast Processing', text: 'Same-day digital receipt & tracking' },
        { title: 'Trusted Locally', text: 'Backed by AKS Empire, Rewa' }
      ]
    },
    emi: {
      enabled: true,
      kicker: 'FINANCE & LOAN PLANNER',
      title: 'Instant Loan EMI Calculator',
      description: 'Plan your Personal, Business, or Mudra Loan monthly installment before applying at Solvia.',
      defaultAmount: 100000,
      defaultRate: 12,
      defaultMonths: 24,
      presets: [
        { label: '₹50,000 • 1 Yr', amount: 50000, rate: 12, months: 12 },
        { label: '₹1,00,000 • 2 Yrs', amount: 100000, rate: 12, months: 24 },
        { label: '₹3,00,000 • 3 Yrs', amount: 300000, rate: 12, months: 36 },
        { label: '₹5,00,000 • 4 Yrs', amount: 500000, rate: 11.5, months: 48 }
      ]
    },
    checklists: [
      {
        id: 'pan',
        title: 'PAN Card (New / Correction)',
        items: [
          'Aadhaar Card (with linked mobile number for instant e-KYC)',
          '2 Recent Passport Size Photographs',
          'Active Mobile Number & Email ID',
          'Old PAN Copy / Supporting Proof (for correction only)'
        ]
      },
      {
        id: 'certificates',
        title: 'Income / Caste / Domicile Certificate',
        items: [
          'Aadhaar Card of Applicant (and Parent for minors)',
          'Samagra ID (Family & Member ID)',
          'Passport Size Photograph & Mobile Number',
          'Self-Declaration / Affidavit (prepared at center)'
        ]
      },
      {
        id: 'loan',
        title: 'Personal / Business / Mudra Loan',
        items: [
          'Aadhaar Card & PAN Card',
          'Last 6 Months Bank Statement',
          'Income Proof / ITR or Udyam Registration (for Business)',
          '2 Passport Size Photos & Address Proof'
        ]
      },
      {
        id: 'insurance',
        title: 'Vehicle / Health Insurance Renewal',
        items: [
          'Vehicle RC Copy (Registration Certificate)',
          'Previous Insurance Policy Copy (if available)',
          'Owner Aadhaar / PAN & Mobile Number',
          'Vehicle Photos (only if policy is expired)'
        ]
      },
      {
        id: 'msme',
        title: 'Udyam MSME & Business Website',
        items: [
          'Aadhaar Card & PAN Card of Proprietor',
          'Bank Account Details (IFSC & Account No.)',
          'Business Name, Address & Service List',
          'Logo / Shop Photos (optional)'
        ]
      }
    ],
    unitsSection: {
      kicker: 'AKS EMPIRE • ONE EMPIRE, INFINITE SOLUTION',
      titlePlain: 'Our',
      titleEm: 'Units',
      description: 'Unified Ecosystem of Trusted Services — spanning digital services, financial solutions, technology, living, and travel under AKS EMPIRE.',
      parentBadge: 'AKS EMPIRE • GROUP DIVISIONS',
      parentName: 'AKS EMPIRE',
      parentSub: 'ONE EMPIRE, INFINITE SOLUTION',
      divisions: ['AKS Enterprises', 'AKS Technology', 'AKS Financial Services', 'AKS Lifestyle & Services', 'AKS Entertainment'],
      parentDesc: 'AKS Enterprises, AKS Technology, AKS Financial Services, AKS Lifestyle & Services, and AKS Entertainment — united under one trusted parent group.',
      parentDomain: 'aksempire.com',
      parentUrl: 'https://aksempire.com'
    },
    units: [
      { name: 'SOLVIA', division: 'AKS ENTERPRISES', subtitle: 'ONLINE • FINANCE • SERVICES HUB', description: 'MPOnline, CSC, Banking, AEPS, Insurance, Loans, Travel Booking & Digital Services.', link: '', logo: 'assets/solvia-logo.png', flagship: true, badgeText: 'FLAGSHIP HUB', footerNote: 'Current Center • Govindgarh, Rewa' },
      { name: 'KREON', division: 'AKS TECHNOLOGY', subtitle: 'WEB • MOBILE APPS • SOFTWARE TECH', description: 'Custom websites, Android/iOS mobile apps, business software & digital automation.', link: 'https://aksempires.github.io/Kreon/', logo: '', flagship: false },
      { name: 'ARTHAM', division: 'AKS FINANCIAL SERVICES', subtitle: 'LOANS • INSURANCE • WEALTH SOLUTIONS', description: 'Personal, business & MSME loans, insurance advisory, and smart financial planning.', link: 'https://aksempires.github.io/Artham/', logo: '', flagship: false },
      { name: 'SAFAR', division: 'AKS LIFESTYLE & SERVICES', subtitle: 'CAR RENTALS & TAXI', description: 'Local rides, outstation cabs, family tours & reliable station/airport pickups.', link: 'https://aksempires.github.io/Safar/', logo: '', flagship: false },
      { name: 'ROOMZY', division: 'AKS HOME CONNECT', subtitle: 'ROOM RENT & PG SERVICES', description: 'Verified rooms and comfortable PG stays for students and working professionals.', link: 'https://aksempires.github.io/Roomzy/', logo: '', flagship: false },
      { name: 'HOMECRAFT', division: 'AKS LIFESTYLE & SERVICES', subtitle: 'HOME & INTERIOR SERVICES', description: 'Modern home care, renovation support, and lifestyle improvement solutions.', link: 'https://aksempires.github.io/Homecraft/', logo: '', flagship: false }
    ],
    team: {
      enabled: true,
      kicker: 'OUR TEAM',
      titlePlain: 'People Behind',
      titleEm: 'SOLVIA',
      description: 'Dedicated operators and advisors committed to fast, transparent, and respectful service at every step.',
      members: [
        { name: 'Atul Singh Bahroliya', role: 'FOUNDER • AKS EMPIRE', bio: 'Leading Solvia (AKS Enterprises) and multi-sector digital services from Govindgarh, Rewa.', image: '' }
      ]
    },
    reviews: [
      { category: 'PAN & MPONLINE', stars: 5, quote: 'Mera PAN card correction aur Samagra e-KYC bahut hi tezi se aur bina kisi pareshani ke ho gaya. Staff ka behavior bahut helpful hai.', author: 'Rajesh Tiwari, Govindgarh' },
      { category: 'VEHICLE INSURANCE', stars: 5, quote: 'Car aur bike dono ka insurance renewal 5 minute mein ho gaya aur policy PDF turant mil gayi. Best service center in Rewa area.', author: 'Ankit Patel, Rewa (M.P.)' },
      { category: 'WEBSITE & MSME', stars: 5, quote: 'Apne business ke liye Udyam registration aur website dono Solvia (AKS Enterprises) se banwayi. Professional kaam aur sahi guidance.', author: 'Sandeep Gupta, Govindgarh' }
    ],
    faqs: [
      { q: 'Kya mujhe service book karne ke liye pehle center aana zaroori hai?', a: 'Nahi — aap WhatsApp par documents aur requirement bhej kar booking start kar sakte hain. Kai digital services bina center aaye online hi complete ho jaati hain.' },
      { q: 'PAN card aur vehicle insurance kitni der me mil jaata hai?', a: 'Vehicle insurance PDF lagbhag 5–10 minute me mil jaata hai. Instant e-PAN same day aur physical PAN card standard processing timeline me deliver hota hai.' },
      { q: 'Solvia center Govindgarh me kis time open rehta hai?', a: 'Humara center Govindgarh, Rewa (M.P.) me daily working hours me khula rehta hai, aur WhatsApp booking desk par aap kabhi bhi message chhod sakte hain.' }
    ],
    contact: {
      whatsapp: '917804872610',
      phoneDisplay: '+91 78048 72610',
      email: 'contact@aksempire.com',
      office: 'Govindgarh, Rewa (M.P.)',
      mapUrl: 'https://maps.google.com/?q=Govindgarh,Rewa,Madhya+Pradesh',
      domainText: 'aksempire.com',
      domainUrl: 'https://aksempire.com',
      footerAbout: 'AKS ENTERPRISES | An AKS EMPIRE Venture. Your trusted one-stop destination in Govindgarh, Rewa (M.P.) for MPOnline, CSC, Banking, Insurance, Loans, Travel Booking, and Website & App Development.',
      footerCopyright: 'SOLVIA — AKS ENTERPRISES | An AKS EMPIRE Venture. All Rights Reserved.'
    }
  };

  var siteData = JSON.parse(JSON.stringify(DEFAULT_DATA));

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function safeUrl(u) {
    var s = String(u || '').trim();
    if (!s) return '#';
    if (/^(https?:\/\/|mailto:|tel:|#|\/|assets\/|data:image\/)/i.test(s)) return s;
    return '#';
  }

  function formatINR(num) {
    return '₹' + Math.round(Number(num) || 0).toLocaleString('en-IN');
  }

  function initials(name) {
    var parts = String(name || 'SL').trim().split(/\s+/);
    if (parts.length >= 2) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    return String(name || 'SL').slice(0, 2).toUpperCase();
  }

  function attachLogoFallback(imgEl) {
    if (!imgEl || imgEl.dataset.fbBound) return;
    imgEl.dataset.fbBound = '1';
    imgEl.addEventListener('error', function () {
      var cur = imgEl.getAttribute('src') || '';
      if (cur.indexOf('assets/') === 0) imgEl.src = cur.replace('assets/', '');
    });
  }

  function hasFirebase() {
    var cfg = window.SOLVIA_FIREBASE_CONFIG;
    return !!(cfg && cfg.apiKey && cfg.projectId && typeof firebase !== 'undefined');
  }

  function mergeDefaults(inc) {
    var base = JSON.parse(JSON.stringify(DEFAULT_DATA));
    if (!inc || typeof inc !== 'object') return base;
    Object.keys(base).forEach(function (k) {
      if (inc[k] !== undefined) {
        if (Array.isArray(base[k])) base[k] = Array.isArray(inc[k]) ? inc[k] : base[k];
        else if (base[k] && typeof base[k] === 'object') base[k] = Object.assign({}, base[k], inc[k]);
        else base[k] = inc[k];
      }
    });
    return base;
  }

  /* EMI Calculation */
  function updateEmi() {
    var P = Number(document.getElementById('loanAmount').value) || 100000;
    var annualRate = Number(document.getElementById('loanRate').value) || 12;
    var n = Number(document.getElementById('loanTenure').value) || 24;
    var r = annualRate / 12 / 100;
    var emi = r > 0 ? (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1) : (P / n);
    var total = emi * n;
    var interest = total - P;

    document.getElementById('loanAmountVal').textContent = formatINR(P);
    document.getElementById('loanRateVal').textContent = annualRate + '%';
    document.getElementById('loanTenureVal').textContent = n + ' Months';
    document.getElementById('emiMonthly').textContent = formatINR(emi);
    document.getElementById('emiPrincipal').textContent = formatINR(P);
    document.getElementById('emiInterest').textContent = formatINR(interest);
    document.getElementById('emiTotal').textContent = formatINR(total);
  }

  /* Checklist Renderer */
  function renderChecklist(id) {
    var list = siteData.checklists || [];
    if (!list.length) return;
    var active = list[0];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) { active = list[i]; break; }
    }
    var sel = document.getElementById('docServiceSelect');
    if (sel) sel.value = active.id;
    document.getElementById('activeChecklistName').textContent = active.title || 'Checklist';

    var box = document.getElementById('docItemsList');
    var items = active.items || [];
    box.innerHTML = items.map(function (txt, idx) {
      return '<label class="doc-check-item"><input type="checkbox" data-doc-idx="' + idx + '"><span>' + esc(txt) + '</span></label>';
    }).join('');

    function updateProgress() {
      var checks = box.querySelectorAll('input[type="checkbox"]');
      var done = 0;
      checks.forEach(function (c) {
        c.parentElement.classList.toggle('checked', c.checked);
        if (c.checked) done++;
      });
      var total = checks.length || 1;
      document.getElementById('docProgressText').textContent = done + ' of ' + checks.length + ' checked';
      document.getElementById('docProgressFill').style.width = Math.round((done / total) * 100) + '%';
    }
    box.querySelectorAll('input[type="checkbox"]').forEach(function (c) {
      c.addEventListener('change', updateProgress);
    });
    updateProgress();
  }

  /* Services Renderer with Search + Filter */
  function renderServices() {
    var q = (document.getElementById('serviceSearch').value || '').trim().toLowerCase();
    var grid = document.getElementById('servicesGrid');
    var items = siteData.services || [];

    var filtered = items.filter(function (s) {
      var catOk = activeCategory === 'all' || (s.category || '').toLowerCase() === activeCategory.toLowerCase();
      var text = ((s.title || '') + ' ' + (s.description || '') + ' ' + (s.tag || '') + ' ' + (s.category || '')).toLowerCase();
      var qOk = !q || text.indexOf(q) !== -1;
      return catOk && qOk;
    });

    if (!filtered.length) {
      grid.innerHTML = '<div class="service-card"><h3>No matching service found</h3><p>Try searching another keyword or contact our Govindgarh desk directly.</p></div>';
      return;
    }

    grid.innerHTML = filtered.map(function (s) {
      var imgHtml = s.image ? '<img class="srv-img-banner" src="' + esc(safeUrl(s.image)) + '" alt="' + esc(s.title) + '" loading="lazy">' : '';
      var docsBtn = s.checklistId
        ? '<button class="docs-link-btn" type="button" data-open-doc="' + esc(s.checklistId) + '">Required Docs</button>'
        : '<span class="docs-link-btn">Instant Desk</span>';
      return '<article class="service-card">'
        + imgHtml
        + '<div class="srv-top">'
        + '<span class="srv-tag">' + esc(s.tag || s.category || 'SERVICE') + '</span>'
        + '<span class="srv-ico-box" aria-hidden="true">' + esc(s.icon || '✦') + '</span>'
        + '</div>'
        + '<h3>' + esc(s.title) + '</h3>'
        + '<p>' + esc(s.description) + '</p>'
        + '<div class="srv-foot">'
        + docsBtn
        + '<button class="btn-amber-soft" type="button" data-book-srv="' + esc(s.title) + '">Book / Enquire</button>'
        + '</div>'
        + '</article>';
    }).join('');

    grid.querySelectorAll('[data-open-doc]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        renderChecklist(btn.getAttribute('data-open-doc'));
        document.getElementById('checklist').scrollIntoView({ behavior: 'smooth' });
      });
    });
    grid.querySelectorAll('[data-book-srv]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        preselectBookingService(btn.getAttribute('data-book-srv'));
      });
    });
  }

  function preselectBookingService(srvName) {
    var sel = document.getElementById('bkService');
    if (sel && srvName) {
      var found = false;
      for (var i = 0; i < sel.options.length; i++) {
        if (sel.options[i].value.toLowerCase() === srvName.toLowerCase()) {
          sel.selectedIndex = i;
          found = true;
          break;
        }
      }
      if (!found) {
        var opt = document.createElement('option');
        opt.value = srvName;
        opt.textContent = srvName;
        sel.appendChild(opt);
        sel.value = srvName;
      }
    }
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    setTimeout(function () { document.getElementById('bkName').focus(); }, 400);
  }

  function renderAll() {
    var b = siteData.brand || {};
    var h = siteData.hero || {};
    var c = siteData.contact || {};
    var logoPath = safeUrl(b.logo || 'assets/solvia-logo.png');

    /* Header & Logos */
    ['headerLogo', 'footerLogo'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) { el.src = logoPath; attachLogoFallback(el); }
    });
    var heroImg = document.getElementById('heroMainImage');
    if (heroImg) { heroImg.src = safeUrl(h.mainImage || logoPath); attachLogoFallback(heroImg); }

    document.getElementById('headerBrandTitle').textContent = b.name || 'SOLVIA';
    document.getElementById('headerBrandSub').textContent = b.subtitle || 'ONLINE • FINANCE • SERVICES';
    document.getElementById('footerBrandName').textContent = b.name || 'SOLVIA';
    document.getElementById('footerBrandSub').textContent = b.subtitle || 'ONLINE • FINANCE • SERVICES';
    document.title = (b.name || 'SOLVIA') + ' — ' + (b.subtitle || 'Online • Finance • Services');

    var hCta = document.getElementById('headerCta');
    if (b.headerCtaText) hCta.textContent = b.headerCtaText;
    if (b.headerCtaLink) hCta.href = safeUrl(b.headerCtaLink);

    /* Menu */
    if (Array.isArray(siteData.menu) && siteData.menu.length) {
      var navMenu = document.getElementById('navMenu');
      var visMenu = siteData.menu.filter(function (m) { return m.visible !== false && m.label; });
      navMenu.innerHTML = visMenu.map(function (m) {
        var ext = /^https?:\/\//i.test(m.href || '') ? ' target="_blank" rel="noopener"' : '';
        return '<a href="' + esc(safeUrl(m.href)) + '"' + ext + '>' + esc(m.label) + '</a>';
      }).join('');
      navMenu.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
          navMenu.classList.remove('open');
          document.getElementById('menuToggle').classList.remove('open');
        });
      });
    }

    /* Hero */
    document.getElementById('heroKicker').textContent = h.kicker || '';
    document.getElementById('heroTitle').innerHTML = esc(h.titleLine1 || '') + '<br>' + esc(h.titleLine2 || '') + ' <span>' + esc(h.titleHighlight || '') + '</span>';
    document.getElementById('heroLead').textContent = h.description || '';
    document.getElementById('heroBtnPrimary').textContent = h.primaryBtnText || 'Explore Services';
    document.getElementById('heroBtnPrimary').href = safeUrl(h.primaryBtnLink || '#services');
    document.getElementById('heroBtnSecondary').textContent = h.secondaryBtnText || 'Document Checklist';
    document.getElementById('heroBtnSecondary').href = safeUrl(h.secondaryBtnLink || '#checklist');
    document.getElementById('heroCardBadge').textContent = h.cardBadge || 'FLAGSHIP SERVICE HUB';
    document.getElementById('heroCardFoot').textContent = h.cardFoot || 'Open • Govindgarh, Rewa (M.P.)';

    if (Array.isArray(h.metrics) && h.metrics.length) {
      document.getElementById('heroMetrics').innerHTML = h.metrics.map(function (m, idx) {
        return (idx > 0 ? '<div class="metric-sep" aria-hidden="true"></div>' : '')
          + '<div class="metric"><strong>' + esc(m.val) + '</strong><span>' + esc(m.label) + '</span></div>';
      }).join('');
    }

    /* Services Heading, Categories & Booking Select */
    var ss = siteData.servicesSection || {};
    document.getElementById('srvKicker').textContent = ss.kicker || 'COMPLETE SERVICE PORTFOLIO';
    document.getElementById('srvTitle').innerHTML = esc(ss.titlePlain || '') + ' <em>' + esc(ss.titleEm || '') + '</em>';
    document.getElementById('srvDesc').textContent = ss.description || '';

    var cats = [];
    (siteData.services || []).forEach(function (s) {
      if (s.category && cats.indexOf(s.category) === -1) cats.push(s.category);
    });
    var fBar = document.getElementById('serviceFilters');
    fBar.innerHTML = '<button class="filter-btn' + (activeCategory === 'all' ? ' active' : '') + '" type="button" data-cat="all">All</button>'
      + cats.map(function (cat) {
        return '<button class="filter-btn' + (activeCategory === cat ? ' active' : '') + '" type="button" data-cat="' + esc(cat) + '">' + esc(cat) + '</button>';
      }).join('');
    fBar.querySelectorAll('.filter-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeCategory = btn.getAttribute('data-cat');
        fBar.querySelectorAll('.filter-btn').forEach(function (x) { x.classList.remove('active'); });
        btn.classList.add('active');
        renderServices();
      });
    });

    /* Ticker from services */
    var ticker = document.getElementById('tickerTrack');
    if (ticker && (siteData.services || []).length) {
      var tk = siteData.services.map(function (s) {
        return '<span>' + esc((s.tag || s.title || '').toUpperCase()) + '</span><i>•</i>';
      }).join('');
      ticker.innerHTML = tk + tk;
    }

    var bkSel = document.getElementById('bkService');
    if (bkSel) {
      bkSel.innerHTML = (siteData.services || []).map(function (s) {
        return '<option value="' + esc(s.title) + '">' + esc(s.title) + '</option>';
      }).join('') + '<option value="General Enquiry">Other / General Enquiry</option>';
    }
    renderServices();

    /* About Us */
    var ab = siteData.about || {};
    document.getElementById('about').classList.toggle('section-hidden', ab.enabled === false);
    document.getElementById('aboutKicker').textContent = ab.kicker || 'ABOUT SOLVIA';
    document.getElementById('aboutTitle').innerHTML = esc(ab.titlePlain || '') + ' <em>' + esc(ab.titleEm || '') + '</em>';
    document.getElementById('aboutDesc1').textContent = ab.description1 || '';
    document.getElementById('aboutDesc2').textContent = ab.description2 || '';
    var abImg = document.getElementById('aboutImage');
    if (abImg) {
      var abSrc = safeUrl(ab.image || logoPath);
      abImg.src = abSrc;
      abImg.classList.toggle('logo-fit', /logo\.png$/i.test(abSrc));
      attachLogoFallback(abImg);
    }
    document.getElementById('aboutHighlights').innerHTML = (ab.highlights || []).map(function (hl) {
      return '<div class="about-hl"><strong>' + esc(hl.title) + '</strong><span>' + esc(hl.text) + '</span></div>';
    }).join('');

    /* EMI Planner */
    var em = siteData.emi || {};
    document.getElementById('emi').classList.toggle('section-hidden', em.enabled === false);
    document.getElementById('emiKicker').textContent = em.kicker || 'FINANCE & LOAN PLANNER';
    document.getElementById('emiTitle').textContent = em.title || 'Instant Loan EMI Calculator';
    document.getElementById('emiDesc').textContent = em.description || '';
    var preWrap = document.getElementById('emiPresets');
    preWrap.innerHTML = (em.presets || []).map(function (p, i) {
      return '<button class="preset-btn" type="button" data-pre="' + i + '">' + esc(p.label) + '</button>';
    }).join('');
    preWrap.querySelectorAll('.preset-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var p = em.presets[Number(btn.getAttribute('data-pre'))];
        if (!p) return;
        document.getElementById('loanAmount').value = p.amount;
        document.getElementById('loanRate').value = p.rate;
        document.getElementById('loanTenure').value = p.months;
        preWrap.querySelectorAll('.preset-btn').forEach(function (x) { x.classList.remove('active'); });
        btn.classList.add('active');
        updateEmi();
      });
    });
    updateEmi();

    /* Checklists Dropdown */
    var docSel = document.getElementById('docServiceSelect');
    docSel.innerHTML = (siteData.checklists || []).map(function (ch) {
      return '<option value="' + esc(ch.id) + '">' + esc(ch.title) + '</option>';
    }).join('');
    if ((siteData.checklists || []).length) renderChecklist(siteData.checklists[0].id);

    /* Our Units & Parent Card */
    var us = siteData.unitsSection || {};
    document.getElementById('unitsKicker').textContent = us.kicker || '';
    document.getElementById('unitsTitle').innerHTML = esc(us.titlePlain || 'Our') + ' <em>' + esc(us.titleEm || 'Units') + '</em>';
    document.getElementById('unitsDesc').textContent = us.description || '';
    document.getElementById('parentDomainPill').textContent = us.parentDomain || 'aksempire.com';
    document.getElementById('parentDomainPill').href = safeUrl(us.parentUrl || 'https://aksempire.com');
    document.getElementById('parentBadge').textContent = us.parentBadge || '';
    document.getElementById('parentName').textContent = us.parentName || 'AKS EMPIRE';
    document.getElementById('parentSub').textContent = us.parentSub || 'ONE EMPIRE, INFINITE SOLUTION';
    document.getElementById('parentDesc').textContent = us.parentDesc || '';
    document.getElementById('parentDomainText').textContent = us.parentDomain || 'aksempire.com';
    document.getElementById('parentPortalBtn').href = safeUrl(us.parentUrl || 'https://aksempire.com');
    document.getElementById('divisionPills').innerHTML = (us.divisions || []).map(function (d) {
      return '<span>' + esc(d) + '</span>';
    }).join('');

    var uGrid = document.getElementById('unitsGrid');
    uGrid.innerHTML = (siteData.units || []).map(function (u) {
      var logoHtml = u.logo ? '<img class="unit-logo-mini unit-fb-img" src="' + esc(safeUrl(u.logo)) + '" alt="' + esc(u.name) + '" loading="lazy">' : '';
      var footHtml = u.flagship
        ? '<span class="current-center"><span class="live-dot"></span>' + esc(u.footerNote || 'Current Center • Govindgarh, Rewa') + '</span>'
        : (u.link
          ? '<a class="btn-navy btn-full" href="' + esc(safeUrl(u.link)) + '" target="_blank" rel="noopener">Visit Website</a>'
          : '<a class="btn-navy btn-full" href="#contact">Enquire Now</a>');
      return '<article class="unit-card' + (u.flagship ? ' flagship' : '') + '">'
        + '<div class="unit-top">'
        + '<span class="unit-div-tag">' + esc(u.division || 'AKS UNIT') + '</span>'
        + (u.flagship ? '<span class="flagship-pill">' + esc(u.badgeText || 'FLAGSHIP HUB') + '</span>' : '')
        + '</div>'
        + '<div class="unit-logo-row">' + logoHtml + '<div><h3>' + esc(u.name) + '</h3><div class="unit-sub">' + esc(u.subtitle || '') + '</div></div></div>'
        + '<p>' + esc(u.description || '') + '</p>'
        + '<div class="unit-foot">' + footHtml + '</div>'
        + '</article>';
    }).join('');
    uGrid.querySelectorAll('.unit-fb-img').forEach(attachLogoFallback);

    /* Footer Unique Divisions/Units List (fixes duplicate AKS LIFESTYLE bug) */
    var fUnits = document.getElementById('footerUnitsList');
    fUnits.innerHTML = (siteData.units || []).map(function (u) {
      var lbl = esc(u.name) + ' (' + esc(u.division || '') + ')';
      return u.link
        ? '<li><a href="' + esc(safeUrl(u.link)) + '" target="_blank" rel="noopener">' + lbl + '</a></li>'
        : '<li><a href="#units">' + lbl + '</a></li>';
    }).join('');

    /* Our Team */
    var tm = siteData.team || {};
    document.getElementById('team').classList.toggle('section-hidden', tm.enabled === false);
    document.getElementById('teamKicker').textContent = tm.kicker || 'OUR TEAM';
    document.getElementById('teamTitle').innerHTML = esc(tm.titlePlain || 'People Behind') + ' <em>' + esc(tm.titleEm || 'SOLVIA') + '</em>';
    document.getElementById('teamDesc').textContent = tm.description || '';
    document.getElementById('teamGrid').innerHTML = (tm.members || []).map(function (m) {
      var media = m.image
        ? '<img src="' + esc(safeUrl(m.image)) + '" alt="' + esc(m.name) + '" loading="lazy">'
        : '<div class="team-initials">' + esc(initials(m.name)) + '</div>';
      return '<article class="team-card"><div class="team-photo">' + media + '</div><div><span class="team-role">' + esc(m.role) + '</span><h3>' + esc(m.name) + '</h3><p>' + esc(m.bio) + '</p></div></article>';
    }).join('');

    /* Reviews */
    document.getElementById('reviewsGrid').innerHTML = (siteData.reviews || []).map(function (rv) {
      var st = '';
      for (var i = 0; i < (Number(rv.stars) || 5); i++) st += '★';
      return '<article class="review-card"><div class="rev-top"><span class="rev-stars">' + st + '</span><span class="rev-cat">' + esc(rv.category || '') + '</span></div>'
        + '<p class="rev-quote">"' + esc(rv.quote) + '"</p>'
        + '<div class="rev-author">— ' + esc(rv.author) + '</div></article>';
    }).join('');

    /* FAQs */
    var faqWrap = document.getElementById('faqList');
    faqWrap.innerHTML = (siteData.faqs || []).map(function (f, i) {
      return '<div class="faq-item' + (i === 0 ? ' open' : '') + '">'
        + '<button class="faq-q" type="button"><span>' + esc(f.q) + '</span><span class="faq-plus">' + (i === 0 ? '−' : '+') + '</span></button>'
        + '<div class="faq-a">' + esc(f.a) + '</div></div>';
    }).join('');
    faqWrap.querySelectorAll('.faq-q').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var item = btn.parentElement;
        var open = item.classList.toggle('open');
        btn.querySelector('.faq-plus').textContent = open ? '−' : '+';
      });
    });

    /* Contact & Footer */
    var waNum = String(c.whatsapp || '917804872610').replace(/\D/g, '') || '917804872610';
    var cleanTel = String(c.phoneDisplay || '+91 78048 72610').replace(/[^\d+]/g, '');
    var waHref = 'https://wa.me/' + waNum + '?text=' + encodeURIComponent('Hello SOLVIA (AKS Enterprises), I need help with a service.');

    document.getElementById('docPhoneLink').href = 'tel:' + cleanTel;
    document.getElementById('docPhoneLink').textContent = 'Enquiry & Booking: ' + (c.phoneDisplay || '+91 78048 72610');
    document.getElementById('docWaBtn').href = waHref;
    document.getElementById('contactPhoneCard').href = 'tel:' + cleanTel;
    document.getElementById('contactPhoneText').textContent = c.phoneDisplay || '+91 78048 72610';
    document.getElementById('contactWaBtn').href = waHref;
    document.getElementById('contactOfficeText').textContent = c.office || 'Govindgarh, Rewa (M.P.)';
    document.getElementById('contactMapLink').href = safeUrl(c.mapUrl || 'https://maps.google.com/?q=Govindgarh,Rewa,Madhya+Pradesh');
    document.getElementById('contactDomainLink').textContent = c.domainText || 'aksempire.com';
    document.getElementById('contactDomainLink').href = safeUrl(c.domainUrl || 'https://aksempire.com');
    document.getElementById('footerOffice').textContent = c.office || 'Govindgarh, Rewa (M.P.)';
    document.getElementById('footerPhone').href = 'tel:' + cleanTel;
    document.getElementById('footerPhone').textContent = 'Enquiry & Booking: ' + (c.phoneDisplay || '+91 78048 72610');
    document.getElementById('footerWa').href = waHref;
    document.getElementById('footerDomain').textContent = c.domainText || 'aksempire.com';
    document.getElementById('footerDomain').href = safeUrl(c.domainUrl || 'https://aksempire.com');
    document.getElementById('footerAbout').textContent = c.footerAbout || '';
    document.getElementById('footerCopyright').textContent = c.footerCopyright || '';
    document.getElementById('waFab').href = waHref;
  }

  function applyLanguage(lang) {
    currentLang = lang;
    var d = I18N[lang] || I18N.en;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (d[k]) el.textContent = d[k];
    });
    document.getElementById('langToggle').textContent = lang === 'en' ? 'हिन्दी' : 'English';
  }

  function loadCmsData() {
    var localObj = null;
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        localObj = mergeDefaults(JSON.parse(raw));
        siteData = localObj;
      }
    } catch (e) {}

    renderAll();

    if (hasFirebase()) {
      try {
        if (!firebase.apps.length) firebase.initializeApp(window.SOLVIA_FIREBASE_CONFIG);
        firebase.firestore().collection('siteContent').doc('solvia').get().then(function (doc) {
          if (doc.exists) {
            siteData = mergeDefaults(doc.data());
            try { localStorage.setItem(STORAGE_KEY, JSON.stringify(siteData)); } catch (e) {}
            renderAll();
          }
        }).catch(function () {});
      } catch (e) {}
    } else if (typeof fetch === 'function') {
      fetch('solvia-data.json?t=' + Date.now(), { cache: 'no-store' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) {
          if (!j) return;
          var lts = localObj && localObj.updatedAt ? Number(localObj.updatedAt) : 0;
          var fts = j.updatedAt ? Number(j.updatedAt) : 0;
          if (!localObj || fts >= lts) {
            siteData = mergeDefaults(j);
            renderAll();
          }
        }).catch(function () {});
    }
  }

  /* Event Bindings */
  document.getElementById('year').textContent = new Date().getFullYear();

  var menuToggle = document.getElementById('menuToggle');
  var navMenu = document.getElementById('navMenu');
  menuToggle.addEventListener('click', function () {
    var open = navMenu.classList.toggle('open');
    menuToggle.classList.toggle('open', open);
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  document.getElementById('langToggle').addEventListener('click', function () {
    applyLanguage(currentLang === 'en' ? 'hi' : 'en');
  });

  document.getElementById('serviceSearch').addEventListener('input', renderServices);

  ['loanAmount', 'loanRate', 'loanTenure'].forEach(function (id) {
    document.getElementById(id).addEventListener('input', updateEmi);
  });

  document.getElementById('emiApplyBtn').addEventListener('click', function () {
    var amt = document.getElementById('loanAmountVal').textContent;
    var emi = document.getElementById('emiMonthly').textContent;
    var ten = document.getElementById('loanTenureVal').textContent;
    document.getElementById('bkNote').value = 'Loan Enquiry: Amount ' + amt + ' for ' + ten + ' (Est. EMI ' + emi + '/month).';
    preselectBookingService('Personal, Business & Mudra Loans');
  });

  document.getElementById('docServiceSelect').addEventListener('change', function (e) {
    renderChecklist(e.target.value);
  });

  document.getElementById('copyChecklistBtn').addEventListener('click', function () {
    var title = document.getElementById('activeChecklistName').textContent;
    var items = Array.prototype.map.call(document.querySelectorAll('#docItemsList span'), function (s, idx) {
      return (idx + 1) + '. ' + s.textContent;
    });
    var text = 'SOLVIA Document Checklist — ' + title + '\n' + items.join('\n');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text);
    }
    var btn = document.getElementById('copyChecklistBtn');
    btn.textContent = 'Copied!';
    setTimeout(function () { btn.textContent = 'Copy Checklist'; }, 1800);
  });

  document.getElementById('bookingForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var name = document.getElementById('bkName').value.trim();
    var phone = document.getElementById('bkPhone').value.trim();
    var srv = document.getElementById('bkService').value;
    var note = document.getElementById('bkNote').value.trim();
    if (!name || !phone || !note) return;

    var waNum = String((siteData.contact && siteData.contact.whatsapp) || '917804872610').replace(/\D/g, '');
    var lines = [
      '*SOLVIA — SERVICE BOOKING REQUEST*',
      '*Name:* ' + name,
      '*Mobile:* ' + phone,
      '*Service:* ' + srv,
      '*Details:* ' + note
    ];
    window.open('https://wa.me/' + waNum + '?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
  });

  loadCmsData();
})();
