/* SOLVIA by AKS ENTERPRISES (An AKS EMPIRE Venture) — Dynamic CMS, EMI, Checklist, Socials & Draggable "Aks Solvia" AI (v3) */
(function () {
  'use strict';

  var STORAGE_KEY = 'solvia_cms_data_v1';
  var FAB_POS_KEY = 'solvia_aks_fab_pos_v1';
  var PARENT_HUB_URL = 'https://aksempires.github.io/Aks/';
  var currentLang = 'en';
  var activeCategory = 'all';
  var firestoreLoaded = false;

  var SOCIAL_PLATFORMS = [
    {
      key: 'instagram',
      label: 'Instagram',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>'
    },
    {
      key: 'facebook',
      label: 'Facebook',
      svg: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"/></svg>'
    },
    {
      key: 'youtube',
      label: 'YouTube',
      svg: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>'
    },
    {
      key: 'telegram',
      label: 'Telegram',
      svg: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.93 4.18a1.15 1.15 0 0 0-1.22-.2L2.76 11.16a1.1 1.1 0 0 0 .06 2.06l4.48 1.48 1.72 5.26a.85.85 0 0 0 1.42.34l2.53-2.46 4.74 3.5a1.15 1.15 0 0 0 1.8-.68l2.86-15.27a1.15 1.15 0 0 0-.44-1.21zM9.18 14.37l8.53-5.43-6.64 6.72-.28 2.95-1.19-3.65-3.22-1.07 11.46-4.58-8.66 5.06z"/></svg>'
    },
    {
      key: 'x',
      label: 'X',
      svg: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>'
    }
  ];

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
  "updatedAt": 1798220000000,
  "brand": {
    "name": "SOLVIA",
    "subtitle": "ONLINE • FINANCE • SERVICES",
    "logo": "assets/solvia-logo.png",
    "headerCtaText": "Book Service",
    "headerCtaLink": "#contact"
  },
  "menu": [
    {
      "label": "Services",
      "href": "#services",
      "visible": true,
      "i18n": "navServices"
    },
    {
      "label": "About Us",
      "href": "#about",
      "visible": true,
      "i18n": "navAbout"
    },
    {
      "label": "EMI Planner",
      "href": "#emi",
      "visible": true,
      "i18n": "navEmi"
    },
    {
      "label": "Documents",
      "href": "#checklist",
      "visible": true,
      "i18n": "navDocs"
    },
    {
      "label": "Our Team",
      "href": "#team",
      "visible": true,
      "i18n": "navTeam"
    },
    {
      "label": "Our Units",
      "href": "#units",
      "visible": true,
      "i18n": "navUnits"
    },
    {
      "label": "Contact",
      "href": "#contact",
      "visible": true,
      "i18n": "navContact"
    }
  ],
  "hero": {
    "kicker": "AKS ENTERPRISES • AN AKS EMPIRE VENTURE",
    "titleLine1": "Smart Digital,",
    "titleLine2": "Finance &",
    "titleHighlight": "Online Hub.",
    "description": "Your trusted one-stop center in Govindgarh, Rewa (M.P.) for MPOnline, CSC, PAN & Passport, Banking, Insurance, Loans, Travel Booking, and Digital Solutions — by AKS ENTERPRISES, An AKS EMPIRE Venture.",
    "primaryBtnText": "Explore Services",
    "primaryBtnLink": "#services",
    "secondaryBtnText": "Document Checklist",
    "secondaryBtnLink": "#checklist",
    "mainImage": "assets/solvia-logo.png",
    "cardBadge": "FLAGSHIP SERVICE HUB • AKS ENTERPRISES",
    "cardFoot": "Open at 10:00 AM • Govindgarh, Rewa (M.P.)",
    "metrics": [
      {
        "val": "50+",
        "label": "Digital Services"
      },
      {
        "val": "Instant",
        "label": "e-KYC & Support"
      },
      {
        "val": "Govindgarh",
        "label": "Rewa, M.P."
      }
    ]
  },
  "servicesSection": {
    "kicker": "COMPLETE SERVICE PORTFOLIO",
    "titlePlain": "All Online, Finance &",
    "titleEm": "Digital Services",
    "description": "Search any service, verify required documents in one tap, or send an instant booking request on WhatsApp."
  },
  "services": [
    {
      "id": "mponline",
      "category": "MPOnline & CSC",
      "tag": "MPONLINE & CSC",
      "title": "Government Portals & Certificates",
      "description": "Income, Caste, Domicile certificates, Samagra ID, Sambal Card, and online job/exam forms.",
      "icon": "📄",
      "image": "",
      "checklistId": "certificates"
    },
    {
      "id": "pan",
      "category": "MPOnline & CSC",
      "tag": "IDENTITY & KYC",
      "title": "PAN Card, Voter ID & Passport",
      "description": "New PAN card, instant correction, e-KYC update, Voter ID, and Passport appointments.",
      "icon": "🪪",
      "image": "",
      "checklistId": "pan"
    },
    {
      "id": "banking",
      "category": "Banking & Finance",
      "tag": "BANKING & AEPS",
      "title": "AEPS Cash, Money Transfer & Bills",
      "description": "Aadhaar cash withdrawal, instant domestic money transfer, electricity, FASTag & utility bill payments.",
      "icon": "🏦",
      "image": "",
      "checklistId": "banking"
    },
    {
      "id": "insurance",
      "category": "Insurance & Loans",
      "tag": "INSURANCE",
      "title": "Vehicle, Health & Life Insurance",
      "description": "Instant 2-wheeler & 4-wheeler renewal with PDF policy, plus family health and term protection.",
      "icon": "🛡️",
      "image": "",
      "checklistId": "insurance"
    },
    {
      "id": "loans",
      "category": "Insurance & Loans",
      "tag": "LOANS & CREDIT",
      "title": "Personal, Business & Mudra Loans",
      "description": "Complete eligibility check, documentation assistance, and transparent EMI planning for quick approval.",
      "icon": "💼",
      "image": "",
      "checklistId": "loan"
    },
    {
      "id": "travel",
      "category": "Travel & Digital",
      "tag": "TRAVEL DESK",
      "title": "Train, Flight & Cab Booking",
      "description": "IRCTC rail tickets, flight booking, hotel reservations, and SAFAR intercity taxi dispatch.",
      "icon": "✈️",
      "image": "",
      "checklistId": "travel"
    },
    {
      "id": "webdev",
      "category": "Website & App Dev",
      "tag": "DIGITAL GROWTH",
      "title": "Business Website, QR Menu & MSME",
      "description": "Udyam MSME registration, Google Business setup, QR ordering menus, and custom websites via Kreon.",
      "icon": "💻",
      "image": "",
      "checklistId": "msme"
    }
  ],
  "about": {
    "enabled": true,
    "kicker": "ABOUT SOLVIA • AN AKS EMPIRE VENTURE",
    "titlePlain": "One Reliable Counter.",
    "titleEm": "Zero Hassle.",
    "description1": "SOLVIA is the flagship physical digital, financial, and travel service center of AKS ENTERPRISES — An AKS EMPIRE Venture, located in Ward No. 09, Govindgarh, District Rewa (Madhya Pradesh).",
    "description2": "Whether it is MPOnline/CSC certificates, PAN & Passport applications, AEPS banking, insurance renewals, business loans, or travel & digital solutions — we deliver fast turnaround with clear fees and personal guidance.",
    "image": "assets/solvia-logo.png",
    "highlights": [
      {
        "title": "Authorized Desk",
        "text": "MPOnline, CSC & financial support"
      },
      {
        "title": "Fast Processing",
        "text": "Same-day digital receipt & tracking"
      },
      {
        "title": "AKS Empire Backed",
        "text": "AKS ENTERPRISES • An AKS EMPIRE Venture"
      }
    ]
  },
  "emi": {
    "enabled": true,
    "kicker": "FINANCE & LOAN PLANNER",
    "title": "Instant Loan EMI Calculator",
    "description": "Plan your Personal, Business, or Mudra Loan monthly installment before applying at Solvia (AKS Enterprises).",
    "defaultAmount": 100000,
    "defaultRate": 12,
    "defaultMonths": 24,
    "presets": [
      {
        "label": "₹50,000 • 1 Yr",
        "amount": 50000,
        "rate": 12,
        "months": 12
      },
      {
        "label": "₹1,00,000 • 2 Yrs",
        "amount": 100000,
        "rate": 12,
        "months": 24
      },
      {
        "label": "₹3,00,000 • 3 Yrs",
        "amount": 300000,
        "rate": 12,
        "months": 36
      },
      {
        "label": "₹5,00,000 • 4 Yrs",
        "amount": 500000,
        "rate": 11.5,
        "months": 48
      }
    ]
  },
  "checklists": [
    {
      "id": "pan",
      "title": "PAN Card (New / Correction)",
      "items": [
        "Aadhaar Card (with linked mobile number for instant e-KYC)",
        "2 Recent Passport Size Photographs",
        "Active Mobile Number & Email ID",
        "Old PAN Copy / Supporting Proof (for correction only)"
      ]
    },
    {
      "id": "certificates",
      "title": "Income / Caste / Domicile Certificate",
      "items": [
        "Aadhaar Card of Applicant (and Parent for minors)",
        "Samagra ID (Family & Member ID)",
        "Passport Size Photograph & Mobile Number",
        "Self-Declaration / Affidavit (prepared at center)"
      ]
    },
    {
      "id": "banking",
      "title": "Banking, AEPS Cash & Bill Payments",
      "items": [
        "Aadhaar-Linked Bank Account Details (for AEPS cash withdrawal)",
        "Registered Mobile Number (for OTP / receipt SMS)",
        "Beneficiary Account Number & IFSC Code (for money transfer)",
        "Electricity IVRS / Consumer ID or Vehicle Number (for bill & FASTag)"
      ]
    },
    {
      "id": "loan",
      "title": "Personal / Business / Mudra Loan",
      "items": [
        "Aadhaar Card & PAN Card",
        "Last 6 Months Bank Statement",
        "Income Proof / ITR or Udyam Registration (for Business)",
        "2 Passport Size Photos & Address Proof"
      ]
    },
    {
      "id": "insurance",
      "title": "Vehicle / Health Insurance Renewal",
      "items": [
        "Vehicle RC Copy (Registration Certificate)",
        "Previous Insurance Policy Copy (if available)",
        "Owner Aadhaar / PAN & Mobile Number",
        "Vehicle Photos (only if policy is expired)"
      ]
    },
    {
      "id": "travel",
      "title": "Train, Flight & Cab Travel Booking",
      "items": [
        "Passenger Full Name, Age & Gender (as per Govt. ID)",
        "Valid Photo ID Proof (Aadhaar / Voter ID / Passport)",
        "Travel Date, Boarding & Destination Details",
        "Active Mobile Number for E-Ticket / PNR & Driver Dispatch"
      ]
    },
    {
      "id": "msme",
      "title": "Udyam MSME & Business Website",
      "items": [
        "Aadhaar Card & PAN Card of Proprietor",
        "Bank Account Details (IFSC & Account No.)",
        "Business Name, Address & Service List",
        "Logo / Shop Photos (optional)"
      ]
    }
  ],
  "unitsSection": {
    "kicker": "AKS EMPIRE • ONE EMPIRE, INFINITE SOLUTION",
    "titlePlain": "Our",
    "titleEm": "Units",
    "description": "Unified Ecosystem of Trusted Services — spanning digital services, financial solutions, technology, living, and travel under AKS EMPIRE.",
    "parentBadge": "AKS EMPIRE • PARENT GROUP HUB",
    "parentName": "AKS EMPIRE",
    "parentSub": "ONE EMPIRE, INFINITE SOLUTION",
    "divisions": [
      "AKS Enterprises",
      "AKS Technology",
      "AKS Financial Services",
      "AKS Home Connect",
      "AKS Lifestyle & Services"
    ],
    "parentDesc": "AKS Enterprises (Solvia), AKS Technology (Kreon), AKS Financial Services (Artham), AKS Home Connect (Roomzy), and AKS Lifestyle & Services (Safar & Homecraft) — united under one trusted parent group.",
    "parentDomain": "aksempire.com",
    "parentUrl": "https://aksempires.github.io/Aks/"
  },
  "units": [
    {
      "name": "SOLVIA",
      "division": "AKS ENTERPRISES",
      "subtitle": "DIGITAL • FINANCIAL • TRAVEL • ALL SERVICES",
      "shortTag": "Main Shop • All Services",
      "description": "Main physical center for MPOnline, CSC, Banking, AEPS, Insurance, Loans, Travel Booking & Digital Services.",
      "link": "",
      "logo": "assets/solvia-logo.png",
      "flagship": true,
      "badgeText": "FLAGSHIP SHOP",
      "footerNote": "Current Center • Govindgarh, Rewa"
    },
    {
      "name": "KREON",
      "division": "AKS TECHNOLOGY",
      "subtitle": "SMART TECH SOLUTIONS (ONLINE • ALL INDIA)",
      "shortTag": "Smart Tech",
      "description": "Custom websites, mobile apps, QR menus, business software & digital automation across Rewa and All India.",
      "link": "https://aksempires.github.io/Kreon/",
      "logo": "",
      "flagship": false
    },
    {
      "name": "ARTHAM",
      "division": "AKS FINANCIAL SERVICES",
      "subtitle": "INSURANCE • INVESTMENT • LOAN (ALL INDIA)",
      "shortTag": "Finance & Loans",
      "description": "Personal, business & MSME loans, insurance advisory, and SIP planning across Rewa and All India.",
      "link": "https://aksempires.github.io/Artham/",
      "logo": "",
      "flagship": false
    },
    {
      "name": "ROOMZY",
      "division": "AKS HOME CONNECT",
      "subtitle": "ROOM RENT & PG SERVICES",
      "shortTag": "Room Rent & PG",
      "description": "Verified rooms and comfortable PG stays for students, professionals & families in Govindgarh and Rewa.",
      "link": "https://aksempires.github.io/Roomzy/",
      "logo": "",
      "flagship": false
    },
    {
      "name": "SAFAR",
      "division": "AKS LIFESTYLE & SERVICES",
      "subtitle": "TRAVEL • CAR RENTALS & TAXI",
      "shortTag": "Travel & Cabs",
      "description": "Local rides, outstation cabs, wedding cars & reliable station/airport pickups from Govindgarh & Rewa.",
      "link": "https://aksempires.github.io/Safar/",
      "logo": "",
      "flagship": false
    },
    {
      "name": "HOMECRAFT",
      "division": "AKS LIFESTYLE & SERVICES",
      "subtitle": "INTERIORS • TILES • RAILINGS • PAINTING",
      "shortTag": "Home & Interiors",
      "description": "Complete home interiors, tile fitting, stainless steel & glass railings, and professional painting in Rewa.",
      "link": "https://aksempires.github.io/Homecraft/",
      "logo": "",
      "flagship": false
    }
  ],
  "team": {
    "enabled": true,
    "kicker": "OUR TEAM",
    "titlePlain": "People Behind",
    "titleEm": "SOLVIA",
    "description": "Dedicated operators and advisors committed to fast, transparent, and respectful service at every step.",
    "members": [
      {
        "name": "Atul Singh Bahroliya",
        "role": "FOUNDER • AKS EMPIRE & AKS ENTERPRISES",
        "bio": "Leading Solvia by AKS Enterprises (An AKS EMPIRE Venture) and multi-sector digital services from Govindgarh, Rewa.",
        "image": ""
      }
    ]
  },
  "reviews": [
    {
      "category": "PAN & MPONLINE",
      "stars": 5,
      "quote": "Mera PAN card correction aur Samagra e-KYC bahut hi tezi se aur bina kisi pareshani ke ho gaya. Staff ka behavior bahut helpful hai.",
      "author": "Rajesh Tiwari, Govindgarh"
    },
    {
      "category": "VEHICLE INSURANCE",
      "stars": 5,
      "quote": "Car aur bike dono ka insurance renewal 5 minute mein ho gaya aur policy PDF turant mil gayi. Best service center in Rewa area.",
      "author": "Ankit Patel, Rewa (M.P.)"
    },
    {
      "category": "WEBSITE & MSME",
      "stars": 5,
      "quote": "Apne business ke liye Udyam registration aur website dono Solvia (AKS Enterprises) se banwayi. Professional kaam aur sahi guidance.",
      "author": "Sandeep Gupta, Govindgarh"
    }
  ],
  "faqs": [
    {
      "q": "Kya mujhe service book karne ke liye pehle center aana zaroori hai?",
      "a": "Nahi — aap WhatsApp par documents aur requirement bhej kar booking start kar sakte hain. Kai digital services bina center aaye online hi complete ho jaati hain."
    },
    {
      "q": "PAN card aur vehicle insurance kitni der me mil jaata hai?",
      "a": "Vehicle insurance PDF lagbhag 5–10 minute me mil jaata hai. Instant e-PAN same day aur physical PAN card standard processing timeline me deliver hota hai."
    },
    {
      "q": "Solvia (AKS Enterprises) center Govindgarh me kis time open rehta hai?",
      "a": "Humara center Ward No. 09, Govindgarh, Rewa (M.P.) me Monday se Saturday subah 10:00 AM se shaam 6:00 PM tak khula rehta hai (Sunday Off). WhatsApp desk 24×7 available hai."
    }
  ],
  "contact": {
    "whatsapp": "917804872610",
    "phoneDisplay": "+91 78048 72610",
    "email": "empiresaks@gmail.com",
    "office": "Ward No. 09, Govindgarh, Rewa (M.P.)",
    "mapUrl": "https://maps.google.com/?q=Govindgarh,Rewa,Madhya+Pradesh",
    "domainText": "aksempire.com",
    "domainUrl": "https://aksempires.github.io/Aks/",
    "footerAbout": "SOLVIA by AKS ENTERPRISES | An AKS EMPIRE Venture. Your trusted one-stop center in Govindgarh, Rewa (M.P.) for MPOnline, CSC, Banking, AEPS, Insurance, Loans, Travel Booking, and Digital Services.",
    "footerCopyright": "SOLVIA — AKS ENTERPRISES | An AKS EMPIRE Venture. All Rights Reserved.",
    "hideEmptySocials": false,
    "socials": {
      "instagram": "https://www.instagram.com/solvia_aks_enterprises/",
      "facebook": "https://www.facebook.com/share/1FXZiNa4ar/",
      "youtube": "",
      "telegram": "",
      "x": ""
    }
  },
  "assistant": {
    "enabled": true,
    "name": "Aks Solvia — AKS ENTERPRISES",
    "badgeText": "Aks Solvia",
    "welcome": "Namaste! Main Aks Solvia hoon — AKS ENTERPRISES (An AKS EMPIRE Venture) ki AI Assistant. MPOnline, CSC, PAN, Banking, Insurance, Loan ya Travel Booking — aapko kis service me madad chahiye?"
  }
};

  var siteData = JSON.parse(JSON.stringify(DEFAULT_DATA));

  /* ---------- Utilities ---------- */
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function safeUrl(u) {
    var s = String(u || '').trim();
    if (!s) return '#';
    s = s.replace(/^(https?:\/\/)?wa\.me\.(?=\d)/i, 'https://wa.me/');
    if (/^(https?:\/\/|mailto:|tel:|#|\/|assets\/|data:image\/)/i.test(s)) return s;
    if (/^www\./i.test(s)) return 'https://' + s;
    if (/^[a-z0-9-]+(\.[a-z0-9-]+)+(\/|$|\?|#)/i.test(s) && !/\.(html?|php|pdf|png|jpe?g|webp|svg|css|js|json|xml)$/i.test(s)) {
      return 'https://' + s;
    }
    return s;
  }

  function resolveParentHubHref(rawUrl) {
    var u = safeUrl(rawUrl || PARENT_HUB_URL);
    if (/^https?:\/\/(www\.)?aksempire\.com\/?$/i.test(u) || u === '#') {
      return PARENT_HUB_URL;
    }
    return u;
  }

  function formatINR(num) {
    return '₹' + Math.round(Number(num) || 0).toLocaleString('en-IN');
  }

  function initials(name) {
    var parts = String(name || 'SL').trim().split(/\s+/).filter(Boolean);
    if (parts.length >= 2) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    return String(name || 'SL').slice(0, 2).toUpperCase();
  }

  function attachLogoFallback(imgEl) {
    if (!imgEl || imgEl.dataset.fbBound) return;
    imgEl.dataset.fbBound = '1';
    imgEl.addEventListener('error', function () {
      var cur = imgEl.getAttribute('src') || '';
      if (!imgEl.dataset.triedAlt && !/^(data:|https?:)/i.test(cur)) {
        imgEl.dataset.triedAlt = '1';
        if (cur.indexOf('assets/') === 0) imgEl.src = cur.replace(/^assets\//, '');
        else imgEl.src = 'assets/' + cur;
      }
    });
  }

  function hasFirebase() {
    var cfg = window.SOLVIA_FIREBASE_CONFIG;
    return !!(
      cfg &&
      cfg.apiKey &&
      cfg.projectId &&
      String(cfg.apiKey).indexOf('YOUR_') !== 0 &&
      String(cfg.projectId).indexOf('YOUR_') !== 0 &&
      typeof firebase !== 'undefined'
    );
  }

  function mergeDefaults(inc) {
    var base = JSON.parse(JSON.stringify(DEFAULT_DATA));
    if (!inc || typeof inc !== 'object') return base;
    Object.keys(base).forEach(function (k) {
      if (inc[k] !== undefined) {
        if (Array.isArray(base[k])) {
          base[k] = Array.isArray(inc[k]) ? inc[k] : base[k];
        } else if (base[k] && typeof base[k] === 'object') {
          base[k] = Object.assign({}, base[k], inc[k]);
          if (k === 'contact' && inc.contact && inc.contact.socials) {
            base.contact.socials = Object.assign({}, DEFAULT_DATA.contact.socials, inc.contact.socials);
          }
        } else {
          base[k] = inc[k];
        }
      }
    });

    /* Auto-heal missing banking & travel checklists from older saved data */
    if (Array.isArray(base.checklists)) {
      var existingIds = base.checklists.map(function (c) { return String(c.id || '').toLowerCase(); });
      DEFAULT_DATA.checklists.forEach(function (defCh) {
        if (existingIds.indexOf(defCh.id) === -1) {
          base.checklists.push(JSON.parse(JSON.stringify(defCh)));
        }
      });
    }

    /* Auto-upgrade old inactive contact@aksempire.com & aksempire.com URL while preserving aksempire.com display label */
    if (base.contact) {
      if (!base.contact.email || /contact@aksempire\.com/i.test(base.contact.email)) {
        base.contact.email = 'empiresaks@gmail.com';
      }
      base.contact.domainUrl = resolveParentHubHref(base.contact.domainUrl);
      if (base.contact.socials) {
        if (/instagram\.com\/aks_empires/i.test(base.contact.socials.instagram || '')) {
          base.contact.socials.instagram = 'https://www.instagram.com/solvia_aks_enterprises/';
        }
        if (/facebook\.com\/share\/1Jx6AJEw26/i.test(base.contact.socials.facebook || '')) {
          base.contact.socials.facebook = 'https://www.facebook.com/share/1FXZiNa4ar/';
        }
      }
    }
    if (base.unitsSection) {
      base.unitsSection.parentUrl = resolveParentHubHref(base.unitsSection.parentUrl);
    }
    return base;
  }

  function getUnitShortMeta(u) {
    var n = String((u && u.name) || '').toLowerCase();
    var customShort = u && u.shortTag ? String(u.shortTag).trim() : '';
    var icons = {
      solvia: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18"/></svg>',
      kreon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/><rect x="10" y="10" width="4" height="4"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></svg>',
      artham: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 17l6-6 4 4 7-7"/><path d="M14 8h6v6"/><path d="M3 21h18"/></svg>',
      roomzy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M9.5 20v-6h5v6"/></svg>',
      safar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 11l1.8-4.5A2 2 0 0 1 8.65 5h6.7a2 2 0 0 1 1.85 1.5L19 11"/><path d="M3 11h18v6a1 1 0 0 1-1 1h-1v1.5a1 1 0 0 1-2 0V18H7v1.5a1 1 0 0 1-2 0V18H4a1 1 0 0 1-1-1v-6z"/><circle cx="7.5" cy="14.5" r="1"/><circle cx="16.5" cy="14.5" r="1"/></svg>',
      homecraft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 13V9a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"/><path d="M2 13a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v2h10v-2a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v5H2v-5z"/><path d="M5 18v2M19 18v2"/></svg>',
      default: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.1 5.9L20 10l-5.9 2.1L12 18l-2.1-5.9L4 10l5.9-2.1L12 2z"/></svg>'
    };
    if (n.indexOf('solvia') !== -1) return { icon: icons.solvia, sub: customShort || 'Main Shop • Services' };
    if (n.indexOf('kreon') !== -1) return { icon: icons.kreon, sub: customShort || 'Smart Tech' };
    if (n.indexOf('artham') !== -1) return { icon: icons.artham, sub: customShort || 'Finance & Loans' };
    if (n.indexOf('roomzy') !== -1) return { icon: icons.roomzy, sub: customShort || 'Room Rent & PG' };
    if (n.indexOf('safar') !== -1) return { icon: icons.safar, sub: customShort || 'Travel & Cabs' };
    if (n.indexOf('homecraft') !== -1) return { icon: icons.homecraft, sub: customShort || 'Home & Interiors' };
    return { icon: icons.default, sub: customShort || (u.division || 'AKS Unit') };
  }

  /* ---------- Scoped CSS for Compact Footer Units, Connect With Us & Draggable "Aks Solvia" ---------- */
  function injectDynamicStyles() {
    if (document.getElementById('solviaDynamicStyles')) return;
    var style = document.createElement('style');
    style.id = 'solviaDynamicStyles';
    style.textContent = ''
      + '.wa-fab{display:none !important;}'
      + '.solvia-venture-pill{display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap;margin:10px 0 12px;padding:6px 12px;border-radius:999px;background:rgba(13,148,136,0.16);border:1px solid rgba(94,234,212,0.34);color:#cbd5e1;font-size:0.72rem;font-weight:700;letter-spacing:0.6px;}'
      + '.solvia-venture-pill a{color:#5eead4;font-weight:800;text-decoration:none;}'
      + '.solvia-venture-pill a:hover{text-decoration:underline;}'
      /* Compact 2-Column Footer Units Grid */
      + '.solvia-footer-units-grid{display:grid !important;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;list-style:none !important;padding:0 !important;margin:10px 0 0 !important;}'
      + '.solvia-footer-units-grid li{margin:0 !important;padding:0 !important;list-style:none !important;min-width:0;}'
      + '.solvia-unit-mini-card{display:flex !important;flex-direction:column;justify-content:space-between;gap:5px;padding:10px 10px 9px;border-radius:12px;background:rgba(255,255,255,0.04);border:1px solid rgba(94,234,212,0.2);text-decoration:none !important;transition:transform .2s ease,border-color .2s ease,background .2s ease;height:100%;box-sizing:border-box;min-width:0;}'
      + '.solvia-unit-mini-card:hover{transform:translateY(-2px);border-color:#5eead4;background:rgba(13,148,136,0.16);}'
      + '.solvia-um-top{display:flex;align-items:center;gap:6px;min-width:0;}'
      + '.solvia-um-ico{width:15px;height:15px;color:#5eead4;flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;}'
      + '.solvia-um-ico svg{width:15px;height:15px;display:block;}'
      + '.solvia-um-name{color:#f8fafc;font-weight:800;font-size:0.78rem;letter-spacing:0.5px;text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}'
      + '.solvia-um-bottom{display:flex;align-items:center;justify-content:space-between;gap:4px;min-width:0;}'
      + '.solvia-um-sub{color:rgba(226,232,240,0.7);font-size:0.69rem;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}'
      + '.solvia-um-arrow{color:#fbbf24;font-size:0.76rem;font-weight:700;flex-shrink:0;}'
      /* Footer Bottom Connect With Us Bar */
      + '.solvia-footer-connect{margin-top:18px;padding:20px 0 8px;border-top:1px solid rgba(148,163,184,0.22);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;}'
      + '.solvia-footer-connect-title{font-size:0.74rem;font-weight:800;letter-spacing:2.2px;text-transform:uppercase;color:#5eead4;}'
      + '.solvia-footer-social-icons{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:12px;}'
      + '.solvia-social-icon{width:42px;height:42px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.06);border:1px solid rgba(94,234,212,0.42);color:#5eead4;text-decoration:none;transition:transform .2s ease,background .2s ease,border-color .2s ease,color .2s ease,box-shadow .2s ease;}'
      + '.solvia-social-icon svg{width:19px;height:19px;display:block;}'
      + '.solvia-social-icon:hover{background:linear-gradient(135deg,#14b8a6,#0d9488);color:#042f2e;border-color:#5eead4;transform:translateY(-3px);box-shadow:0 8px 20px rgba(13,148,136,0.38);}'
      + '.solvia-social-icon.is-pending{opacity:0.45;border-style:dashed;}'
      + '.solvia-social-icon.is-pending:hover{opacity:0.88;}'
      /* Draggable Floating "Aks Solvia" AI Assistant */
      + '.solvia-ai-fab{position:fixed;right:16px;bottom:18px;z-index:9990;display:inline-flex;align-items:center;gap:8px;height:52px;padding:0 18px 0 14px;border-radius:999px;border:1.5px solid rgba(94,234,212,0.85);background:linear-gradient(135deg,#0b1f3a 0%,#0f3d56 58%,#0d9488 100%);color:#ffffff;font-family:"Plus Jakarta Sans",system-ui,sans-serif;font-weight:800;font-size:0.85rem;letter-spacing:0.25px;cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;box-shadow:0 12px 30px rgba(11,31,58,0.48),0 0 0 0 rgba(13,148,136,0.45);animation:solviaAiBob 3.2s ease-in-out infinite,solviaAiPulse 2.8s infinite;transition:box-shadow .2s ease,filter .2s ease;}'
      + '.solvia-ai-fab:hover{filter:brightness(1.08);box-shadow:0 16px 34px rgba(13,148,136,0.42);}'
      + '.solvia-ai-fab.is-dragging{cursor:grabbing;animation:none;transform:scale(1.05);box-shadow:0 18px 40px rgba(11,31,58,0.55);transition:none;}'
      + '.solvia-ai-fab svg{width:20px;height:20px;color:#fbbf24;flex-shrink:0;pointer-events:none;}'
      + '.solvia-ai-fab span{pointer-events:none;}'
      + '.solvia-ai-fab-dot{position:absolute;top:2px;right:4px;width:11px;height:11px;border-radius:50%;background:#22c55e;border:2px solid #0b1f3a;}'
      + '@keyframes solviaAiBob{0%,100%{transform:translateY(0);}50%{transform:translateY(-5px);}}'
      + '@keyframes solviaAiPulse{0%{box-shadow:0 12px 30px rgba(11,31,58,0.48),0 0 0 0 rgba(13,148,136,0.48);}70%{box-shadow:0 12px 30px rgba(11,31,58,0.48),0 0 0 13px rgba(13,148,136,0);}100%{box-shadow:0 12px 30px rgba(11,31,58,0.48),0 0 0 0 rgba(13,148,136,0);}}'
      + '.solvia-ai-panel{position:fixed;right:16px;bottom:80px;z-index:9995;width:min(365px,calc(100vw - 24px));max-height:min(540px,calc(100vh - 106px));background:#ffffff;border:1.5px solid #cbd5e1;border-radius:20px;box-shadow:0 24px 64px rgba(11,31,58,0.34);display:none;flex-direction:column;overflow:hidden;font-family:"Plus Jakarta Sans",system-ui,sans-serif;}'
      + '.solvia-ai-panel.open{display:flex;animation:solviaAiPop .2s ease-out;}'
      + '@keyframes solviaAiPop{from{opacity:0;transform:translateY(12px) scale(0.97);}to{opacity:1;transform:translateY(0) scale(1);}}'
      + '.solvia-ai-head{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:13px 15px;background:linear-gradient(135deg,#0b1f3a,#123456);color:#ffffff;}'
      + '.solvia-ai-head-left{display:flex;align-items:center;gap:10px;min-width:0;}'
      + '.solvia-ai-avatar{width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,#14b8a6,#0d9488);color:#ffffff;display:flex;align-items:center;justify-content:center;flex-shrink:0;border:1.5px solid rgba(251,191,36,0.65);}'
      + '.solvia-ai-avatar svg{width:19px;height:19px;color:#fde68a;}'
      + '.solvia-ai-title{color:#ffffff;font-weight:800;font-size:0.88rem;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}'
      + '.solvia-ai-status{display:inline-flex;align-items:center;gap:5px;color:#5eead4;font-size:0.68rem;font-weight:700;}'
      + '.solvia-ai-status i{width:7px;height:7px;border-radius:50%;background:#22c55e;display:inline-block;}'
      + '.solvia-ai-head-btns{display:flex;align-items:center;gap:6px;}'
      + '.solvia-ai-icon-btn{width:30px;height:30px;border-radius:50%;border:1px solid rgba(255,255,255,0.22);background:rgba(255,255,255,0.08);color:#e2e8f0;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;font-size:0.9rem;line-height:1;}'
      + '.solvia-ai-icon-btn:hover{border-color:#5eead4;color:#5eead4;}'
      + '.solvia-ai-messages{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;background:#f8fafc;}'
      + '.solvia-ai-msg{max-width:88%;padding:10px 13px;border-radius:14px;font-size:0.83rem;line-height:1.55;word-wrap:break-word;}'
      + '.solvia-ai-msg.bot{align-self:flex-start;background:#ffffff;border:1px solid #e2e8f0;color:#0f172a;border-bottom-left-radius:4px;box-shadow:0 3px 10px rgba(15,23,42,0.05);}'
      + '.solvia-ai-msg.user{align-self:flex-end;background:linear-gradient(135deg,#0b1f3a,#0f3d56);color:#ffffff;font-weight:600;border-bottom-right-radius:4px;}'
      + '.solvia-ai-msg strong{color:#0f766e;}'
      + '.solvia-ai-msg.user strong{color:#fde68a;}'
      + '.solvia-ai-actions{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;}'
      + '.solvia-ai-action-link{display:inline-flex;align-items:center;gap:5px;padding:6px 11px;border-radius:999px;font-size:0.74rem;font-weight:700;text-decoration:none;background:#f0fdfa;border:1px solid #5eead4;color:#0f766e;transition:all .15s ease;cursor:pointer;}'
      + '.solvia-ai-action-link:hover{background:#0d9488;color:#ffffff;border-color:#0d9488;}'
      + '.solvia-ai-action-link.wa{background:#ecfdf5;border-color:#34d399;color:#047857;}'
      + '.solvia-ai-action-link.wa:hover{background:#16a34a;color:#ffffff;border-color:#16a34a;}'
      + '.solvia-ai-chips{display:flex;gap:6px;overflow-x:auto;padding:8px 12px;background:#f1f5f9;border-top:1px solid #e2e8f0;scrollbar-width:none;}'
      + '.solvia-ai-chips::-webkit-scrollbar{display:none;}'
      + '.solvia-ai-chip{flex-shrink:0;padding:6px 11px;border-radius:999px;border:1px solid #cbd5e1;background:#ffffff;color:#0b1f3a;font-size:0.73rem;font-weight:700;cursor:pointer;white-space:nowrap;}'
      + '.solvia-ai-chip:hover{background:#0b1f3a;color:#ffffff;border-color:#0b1f3a;}'
      + '.solvia-ai-form{display:flex;align-items:center;gap:8px;padding:10px 12px;background:#ffffff;border-top:1px solid #e2e8f0;}'
      + '.solvia-ai-input{flex:1;background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:999px;padding:9px 14px;color:#0f172a;font-size:0.83rem;outline:none;}'
      + '.solvia-ai-input:focus{border-color:#0d9488;background:#ffffff;}'
      + '.solvia-ai-send{width:38px;height:38px;border-radius:50%;border:none;background:linear-gradient(135deg,#0b1f3a,#0d9488);color:#ffffff;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;}'
      + '.solvia-ai-send:hover{filter:brightness(1.08);}'
      + '@media (max-width:480px){.solvia-ai-fab{height:48px;padding:0 15px 0 12px;font-size:0.81rem;}.solvia-ai-panel{right:12px;bottom:74px;}}'
      + '@media (max-width:330px){.solvia-footer-units-grid{grid-template-columns:1fr;}}';
    document.head.appendChild(style);
  }

  injectDynamicStyles();

  /* ---------- Footer Social Bar Renderer ---------- */
  function renderFooterSocialBar(socials, hideEmpty) {
    var footer = document.querySelector('.site-footer');
    if (!footer) return;
    var bar = document.getElementById('footerConnectBar');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'footerConnectBar';
      bar.className = 'container solvia-footer-connect';
      bar.innerHTML = '<span class="solvia-footer-connect-title">Connect With Us</span><div class="solvia-footer-social-icons" id="footerSocialIcons" aria-label="Connect With Us Social Links"></div>';
      footer.appendChild(bar);
    }
    var iconsWrap = document.getElementById('footerSocialIcons');
    if (!iconsWrap) return;

    var s = (socials && typeof socials === 'object') ? socials : {};
    var html = SOCIAL_PLATFORMS.map(function (item) {
      var raw = s[item.key] ? String(s[item.key]).trim() : '';
      if (!raw) {
        if (hideEmpty) return '';
        return '<a class="solvia-social-icon is-pending" href="#contact" aria-label="' + esc(item.label) + '" title="' + esc(item.label) + ' (Coming Soon)">' + item.svg + '</a>';
      }
      var href = safeUrl(raw);
      return '<a class="solvia-social-icon" href="' + esc(href) + '" target="_blank" rel="noopener" aria-label="' + esc(item.label) + '" title="' + esc(item.label) + '">' + item.svg + '</a>';
    }).join('');

    if (!html) {
      bar.style.display = 'none';
    } else {
      bar.style.display = '';
      iconsWrap.innerHTML = html;
    }
  }

  /* ---------- EMI Calculation ---------- */
  function updateEmi() {
    var amtEl = document.getElementById('loanAmount');
    var rateEl = document.getElementById('loanRate');
    var tenEl = document.getElementById('loanTenure');
    if (!amtEl || !rateEl || !tenEl) return;

    var P = Number(amtEl.value) || 100000;
    var annualRate = Number(rateEl.value) || 12;
    var n = Number(tenEl.value) || 24;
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

  /* ---------- Checklist Renderer ---------- */
  function renderChecklist(id) {
    var list = siteData.checklists || [];
    if (!list.length) return;
    var active = list[0];
    var targetId = String(id || '').toLowerCase();
    for (var i = 0; i < list.length; i++) {
      if (String(list[i].id || '').toLowerCase() === targetId) { active = list[i]; break; }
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

  /* ---------- Services Renderer with Search + Filter ---------- */
  function renderServices() {
    var searchInput = document.getElementById('serviceSearch');
    var q = (searchInput ? searchInput.value : '').trim().toLowerCase();
    var grid = document.getElementById('servicesGrid');
    if (!grid) return;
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

  /* ---------- Draggable Free AI Assistant: "Aks Solvia" for AKS ENTERPRISES ---------- */
  var aiWidgetInitialized = false;
  var aiConfig = {
    enabled: true,
    name: 'Aks Solvia — AKS ENTERPRISES',
    badgeText: 'Aks Solvia',
    welcome: 'Namaste! Main Aks Solvia hoon — AKS ENTERPRISES (An AKS EMPIRE Venture) ki AI Assistant. MPOnline, CSC, PAN, Banking, Insurance, Loan ya Travel Booking — aapko kis service me madad chahiye?'
  };

  function generateSolviaAiReply(rawQuery) {
    var q = String(rawQuery || '').trim();
    var ql = q.toLowerCase();
    var c = siteData.contact || {};
    var waNum = String(c.whatsapp || '917804872610').replace(/\D/g, '') || '917804872610';
    var phone = c.phoneDisplay || '+91 78048 72610';
    var email = c.email || 'empiresaks@gmail.com';
    var office = c.office || 'Ward No. 09, Govindgarh, Rewa (M.P.)';
    var waBase = 'https://wa.me/' + waNum + '?text=';

    function waBtn(label, msg) {
      return { label: label, href: waBase + encodeURIComponent(msg), isWa: true };
    }

    /* 0. Self intro */
    if (/(aks\s*solvia|aksa|who are you|tum kaun|aap kaun|naam kya)/i.test(ql)) {
      return {
        html: 'Main <strong>Aks Solvia</strong> hoon — <strong>SOLVIA by AKS ENTERPRISES</strong> (An AKS EMPIRE Venture) ki free AI Assistant. Main aapko shop services, required documents, EMI calculator, shop timings aur direct WhatsApp booking me turant madad karti hoon.',
        actions: [
          { label: 'View All Services', href: '#services' },
          waBtn('WhatsApp Desk', 'Hello SOLVIA (AKS Enterprises), mujhe service ke baare me jankari chahiye.')
        ]
      };
    }

    /* 1. Greetings */
    if (/^(hi|hii+|hello|hey|namaste|namaskar|pranam|hlo|good\s*(morning|afternoon|evening))[\s!.,?]*$/i.test(ql)) {
      return {
        html: 'Namaste! <strong>SOLVIA by AKS ENTERPRISES</strong> (An AKS EMPIRE Venture) me aapka swagat hai. Niche quick buttons par tap karein ya apna sawal likhein — jaise <strong>PAN Card</strong>, <strong>MPOnline/CSC</strong>, <strong>AEPS Banking</strong>, <strong>Insurance</strong>, <strong>Loan EMI</strong> ya <strong>Travel Booking</strong>.',
        actions: [waBtn('Chat on WhatsApp', 'Hello SOLVIA (AKS Enterprises), mujhe service ke baare me baat karni hai.')]
      };
    }

    /* 2. PAN / Voter / Passport */
    if (/(pan\s*card|pan|voter|passport|kyc|ekyc|e-kyc)/i.test(ql)) {
      return {
        html: '<strong>PAN Card, Voter ID &amp; Passport Services</strong><br>New PAN card, instant correction, e-KYC update, Voter ID aur Passport appointment SOLVIA (AKS Enterprises) par jaldi process hota hai.<br><br><strong>Basic Docs:</strong> Aadhaar Card (mobile linked), 2 Passport Photos, Mobile &amp; Email.',
        actions: [
          { label: 'Open PAN Checklist', href: '#checklist', docId: 'pan' },
          waBtn('Book PAN Service', 'Hello SOLVIA (AKS Enterprises), mujhe PAN Card / Identity service karwani hai.')
        ]
      };
    }

    /* 3. MPOnline / CSC / Certificates / Samagra */
    if (/(mponline|mp\s*online|csc|certificate|income|caste|domicile|aay|jati|niwas|samagra|sambal|form|vacancy|exam)/i.test(ql)) {
      return {
        html: '<strong>MPOnline &amp; CSC Government Services</strong><br>Aay, Jati, Niwas Praman Patra (Income/Caste/Domicile), Samagra ID e-KYC, Sambal Card aur sabhi online job/exam forms Govindgarh center par uplabdh hain.',
        actions: [
          { label: 'Certificate Checklist', href: '#checklist', docId: 'certificates' },
          waBtn('Book MPOnline Work', 'Hello SOLVIA (AKS Enterprises), mujhe MPOnline / Certificate service karwani hai.')
        ]
      };
    }

    /* 4. Banking / AEPS / Money Transfer / Bill */
    if (/(bank|banking|aeps|cash|withdraw|paise|paisa|transfer|money|bijli|electricity|bill|fastag)/i.test(ql)) {
      return {
        html: '<strong>Banking, AEPS Cash &amp; Utility Bills</strong><br>Aadhaar se cash withdrawal (AEPS), instant money transfer, electricity bill payment aur FASTag recharge turant receipt ke saath hota hai.',
        actions: [
          { label: 'Banking Checklist', href: '#checklist', docId: 'banking' },
          waBtn('Enquire on WhatsApp', 'Hello SOLVIA (AKS Enterprises), mujhe Banking / AEPS service ke baare me jankari chahiye.')
        ]
      };
    }

    /* 5. Insurance */
    if (/(insurance|bima|beema|policy|bike|car|vehicle|motor|health|life|lic|term)/i.test(ql)) {
      return {
        html: '<strong>Vehicle, Health &amp; Life Insurance</strong><br>2-Wheeler aur 4-Wheeler insurance renewal lagbhag 5–10 minute me instant PDF policy ke saath, plus Family Health &amp; Term Life protection (powered by Artham &amp; AKS Enterprises).',
        actions: [
          { label: 'Insurance Checklist', href: '#checklist', docId: 'insurance' },
          waBtn('Renew / Buy Insurance', 'Hello SOLVIA (AKS Enterprises), mujhe Vehicle / Health Insurance ke baare me quote chahiye.')
        ]
      };
    }

    /* 6. Loans & EMI */
    if (/(loan|emi|mudra|personal\s*loan|business\s*loan|home\s*loan|credit|finance|interest)/i.test(ql)) {
      return {
        html: '<strong>Personal, Business &amp; Mudra Loans</strong><br>Complete eligibility check, documentation help aur transparent EMI calculation ke liye hamara live EMI Calculator use karein ya WhatsApp par enquire karein.',
        actions: [
          { label: 'Open EMI Calculator', href: '#emi' },
          { label: 'Loan Docs Checklist', href: '#checklist', docId: 'loan' },
          waBtn('Apply for Loan', 'Hello SOLVIA (AKS Enterprises), mujhe Loan enquiry karni hai.')
        ]
      };
    }

    /* 7. Travel / Train / Flight / Safar Taxi */
    if (/(travel|train|irctc|ticket|rail|flight|hotel|taxi|cab|safar|car\s*rent)/i.test(ql)) {
      return {
        html: '<strong>Travel Desk — Train, Flight &amp; Cab Booking</strong><br>IRCTC train tickets, flight booking, hotel booking aur <strong>SAFAR</strong> intercity/outstation cabs Govindgarh &amp; Rewa se book kar sakte hain.',
        actions: [
          { label: 'Travel Checklist', href: '#checklist', docId: 'travel' },
          { label: 'Visit SAFAR Portal', href: 'https://aksempires.github.io/Safar/' },
          waBtn('Book Ticket / Cab', 'Hello SOLVIA (AKS Enterprises), mujhe Train / Flight / Cab booking karwani hai.')
        ]
      };
    }

    /* 8. Website / MSME / Kreon */
    if (/(website|web|app|qr\s*menu|msme|udyam|google\s*business|kreon|digital\s*growth)/i.test(ql)) {
      return {
        html: '<strong>Udyam MSME, QR Menu &amp; Website Solutions</strong><br>Udyam MSME registration, Google Business Profile setup aur <strong>Kreon (AKS Technology)</strong> ke through business websites &amp; apps (Rewa &amp; All India).',
        actions: [
          { label: 'MSME Checklist', href: '#checklist', docId: 'msme' },
          { label: 'Visit KREON Portal', href: 'https://aksempires.github.io/Kreon/' },
          waBtn('Enquire Website / MSME', 'Hello SOLVIA (AKS Enterprises), mujhe Udyam MSME / Website ke baare me baat karni hai.')
        ]
      };
    }

    /* 9. Timing / Location / Contact / AKS Empire */
    if (/(time|timing|open|close|sunday|kab|kaha|kahan|address|location|phone|number|contact|email|gmail|owner|atul|aks\s*empire|parent)/i.test(ql)) {
      return {
        html: '<strong>SOLVIA by AKS ENTERPRISES</strong><br><em>An AKS EMPIRE Venture</em><br><br>'
          + '<strong>Shop Timing:</strong> Mon – Sat, 10:00 AM – 6:00 PM (Sunday Off)<br>'
          + '<strong>Address:</strong> ' + esc(office) + '<br>'
          + '<strong>Phone / WhatsApp:</strong> ' + esc(phone) + '<br>'
          + '<strong>Email:</strong> ' + esc(email),
        actions: [
          { label: 'Call Center', href: 'tel:+' + waNum },
          { label: 'Visit AKS EMPIRE Hub', href: resolveParentHubHref(c.domainUrl) },
          waBtn('WhatsApp Now', 'Hello SOLVIA (AKS Enterprises), mujhe aapse connect karna hai.')
        ]
      };
    }

    /* 10. Sister Units (Roomzy, Homecraft, Artham) */
    if (/(roomzy|room|pg|homecraft|interior|tile|railing|paint|artham|unit|brand)/i.test(ql)) {
      return {
        html: '<strong>AKS EMPIRE Ecosystem</strong><br>SOLVIA (AKS Enterprises) ke alawa AKS EMPIRE ke online brands hain: <strong>Kreon</strong> (Tech), <strong>Artham</strong> (Finance), <strong>Roomzy</strong> (Room/PG), <strong>Safar</strong> (Taxi) aur <strong>Homecraft</strong> (Home Services).',
        actions: [
          { label: 'See Our Units', href: '#units' },
          { label: 'Visit aksempire.com', href: resolveParentHubHref(c.domainUrl) }
        ]
      };
    }

    /* 11. Smart Fallback */
    return {
      html: 'Is sawal ke liye hamari <strong>SOLVIA (AKS ENTERPRISES)</strong> team aapko direct best madad de sakti hai. Aap 1 click me WhatsApp par message bhej sakte hain ya niche quick options select karein.',
      actions: [
        waBtn('Send on WhatsApp', 'Hello SOLVIA (AKS Enterprises), mera sawal hai: ' + q),
        { label: 'Document Checklists', href: '#checklist' }
      ]
    };
  }

  function appendAiMessage(role, htmlContent, actions) {
    var box = document.getElementById('solviaAiMessages');
    if (!box) return;
    var msgEl = document.createElement('div');
    msgEl.className = 'solvia-ai-msg ' + role;
    var inner = '<div>' + htmlContent + '</div>';
    if (Array.isArray(actions) && actions.length) {
      inner += '<div class="solvia-ai-actions">' + actions.map(function (a) {
        var href = a.href || '#contact';
        var isExt = /^https?:/i.test(href);
        var cls = 'solvia-ai-action-link' + (a.isWa ? ' wa' : '');
        var docAttr = a.docId ? ' data-ai-doc="' + esc(a.docId) + '"' : '';
        return '<a class="' + cls + '" href="' + esc(href) + '"' + docAttr + (isExt ? ' target="_blank" rel="noopener"' : '') + '>' + esc(a.label) + '</a>';
      }).join('') + '</div>';
    }
    msgEl.innerHTML = inner;
    box.appendChild(msgEl);
    box.scrollTop = box.scrollHeight;
  }

  function initAiWidget() {
    if (aiWidgetInitialized) {
      updateAiWidgetConfig();
      return;
    }
    aiWidgetInitialized = true;

    var fab = document.createElement('button');
    fab.id = 'solviaAiFab';
    fab.className = 'solvia-ai-fab';
    fab.type = 'button';
    fab.setAttribute('aria-label', 'Open Aks Solvia AI Assistant (Drag to move)');
    fab.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.1 5.9L20 10l-5.9 2.1L12 18l-2.1-5.9L4 10l5.9-2.1L12 2zm7.5 13l1.05 2.95L23.5 19l-2.95 1.05L19.5 23l-1.05-2.95L15.5 19l2.95-1.05L19.5 15zM5 15.5l.8 2.2L8 18.5l-2.2.8L5 21.5l-.8-2.2L2 18.5l2.2-.8L5 15.5z"/></svg><span id="solviaAiFabLabel">' + esc(aiConfig.badgeText) + '</span><span class="solvia-ai-fab-dot" aria-hidden="true"></span>';

    var panel = document.createElement('section');
    panel.id = 'solviaAiPanel';
    panel.className = 'solvia-ai-panel';
    panel.setAttribute('aria-label', 'Aks Solvia AI Assistant');
    panel.innerHTML = ''
      + '<div class="solvia-ai-head">'
      + '  <div class="solvia-ai-head-left">'
      + '    <div class="solvia-ai-avatar"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.1 5.9L20 10l-5.9 2.1L12 18l-2.1-5.9L4 10l5.9-2.1L12 2z"/></svg></div>'
      + '    <div>'
      + '      <div class="solvia-ai-title" id="solviaAiPanelTitle">' + esc(aiConfig.name) + '</div>'
      + '      <div class="solvia-ai-status"><i></i>An AKS EMPIRE Venture • Free 24×7 Help</div>'
      + '    </div>'
      + '  </div>'
      + '  <div class="solvia-ai-head-btns">'
      + '    <button class="solvia-ai-icon-btn" id="solviaAiReset" type="button" title="Reset Chat" aria-label="Reset Chat">↻</button>'
      + '    <button class="solvia-ai-icon-btn" id="solviaAiClose" type="button" title="Close" aria-label="Close">✕</button>'
      + '  </div>'
      + '</div>'
      + '<div class="solvia-ai-messages" id="solviaAiMessages"></div>'
      + '<div class="solvia-ai-chips" id="solviaAiChips">'
      + '  <button class="solvia-ai-chip" type="button" data-q="PAN Card documents">PAN Card</button>'
      + '  <button class="solvia-ai-chip" type="button" data-q="MPOnline CSC certificates">MPOnline / CSC</button>'
      + '  <button class="solvia-ai-chip" type="button" data-q="Banking AEPS cash">AEPS Banking</button>'
      + '  <button class="solvia-ai-chip" type="button" data-q="Vehicle health insurance">Insurance</button>'
      + '  <button class="solvia-ai-chip" type="button" data-q="Loan EMI details">Loan &amp; EMI</button>'
      + '  <button class="solvia-ai-chip" type="button" data-q="Train flight taxi travel booking">Travel Desk</button>'
      + '  <button class="solvia-ai-chip" type="button" data-q="Shop timing aur address">Timing &amp; Address</button>'
      + '</div>'
      + '<form class="solvia-ai-form" id="solviaAiForm">'
      + '  <input class="solvia-ai-input" id="solviaAiInput" type="text" placeholder="Aks Solvia se Hindi ya English me poochein..." autocomplete="off" required>'
      + '  <button class="solvia-ai-send" type="submit" aria-label="Send"><svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg></button>'
      + '</form>';

    document.body.appendChild(fab);
    document.body.appendChild(panel);

    /* Smooth Drag-Anywhere Support (Touch + Mouse) */
    var isDragging = false, hasMoved = false, suppressClick = false;
    var startX = 0, startY = 0, startLeft = 0, startTop = 0;

    function clampFab(left, top) {
      var pad = 10;
      var w = fab.offsetWidth || 138;
      var h = fab.offsetHeight || 50;
      return {
        left: Math.min(Math.max(pad, left), Math.max(pad, window.innerWidth - w - pad)),
        top: Math.min(Math.max(pad, top), Math.max(pad, window.innerHeight - h - pad))
      };
    }

    function setFabPos(left, top) {
      var pos = clampFab(left, top);
      fab.style.left = pos.left + 'px';
      fab.style.top = pos.top + 'px';
      fab.style.right = 'auto';
      fab.style.bottom = 'auto';
    }

    try {
      var saved = JSON.parse(localStorage.getItem(FAB_POS_KEY) || 'null');
      if (saved && typeof saved.left === 'number' && typeof saved.top === 'number') {
        setFabPos(saved.left, saved.top);
      }
    } catch (e) {}

    function onStart(cx, cy) {
      var rect = fab.getBoundingClientRect();
      isDragging = true; hasMoved = false;
      startX = cx; startY = cy;
      startLeft = rect.left; startTop = rect.top;
    }

    function onMove(cx, cy) {
      if (!isDragging) return;
      var dx = cx - startX, dy = cy - startY;
      if (!hasMoved && Math.sqrt(dx * dx + dy * dy) > 6) {
        hasMoved = true;
        fab.classList.add('is-dragging');
      }
      if (hasMoved) setFabPos(startLeft + dx, startTop + dy);
    }

    function onEnd() {
      if (!isDragging) return;
      isDragging = false;
      fab.classList.remove('is-dragging');
      if (hasMoved) {
        suppressClick = true;
        setTimeout(function () { suppressClick = false; }, 260);
        try {
          var r = fab.getBoundingClientRect();
          localStorage.setItem(FAB_POS_KEY, JSON.stringify({ left: Math.round(r.left), top: Math.round(r.top) }));
        } catch (e) {}
      }
    }

    if (window.PointerEvent) {
      fab.addEventListener('pointerdown', function (e) {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        onStart(e.clientX, e.clientY);
      });
      window.addEventListener('pointermove', function (e) { if (isDragging) onMove(e.clientX, e.clientY); }, { passive: true });
      window.addEventListener('pointerup', onEnd);
      window.addEventListener('pointercancel', onEnd);
    } else {
      fab.addEventListener('touchstart', function (e) { if (e.touches && e.touches[0]) onStart(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
      window.addEventListener('touchmove', function (e) { if (isDragging && e.touches && e.touches[0]) onMove(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
      window.addEventListener('touchend', onEnd);
      fab.addEventListener('mousedown', function (e) { if (e.button === 0) onStart(e.clientX, e.clientY); });
      window.addEventListener('mousemove', function (e) { if (isDragging) onMove(e.clientX, e.clientY); });
      window.addEventListener('mouseup', onEnd);
    }

    window.addEventListener('resize', function () {
      if (fab.style.left && fab.style.top && fab.style.left !== 'auto') {
        setFabPos(parseFloat(fab.style.left), parseFloat(fab.style.top));
      }
    });

    function resetChat() {
      var box = document.getElementById('solviaAiMessages');
      if (box) box.innerHTML = '';
      appendAiMessage('bot', esc(aiConfig.welcome));
    }

    function ask(text) {
      var clean = String(text || '').trim();
      if (!clean) return;
      appendAiMessage('user', esc(clean));
      var reply = generateSolviaAiReply(clean);
      setTimeout(function () { appendAiMessage('bot', reply.html, reply.actions); }, 200);
    }

    resetChat();

    fab.addEventListener('click', function () {
      if (suppressClick) return;
      var open = panel.classList.toggle('open');
      if (open) {
        var inp = document.getElementById('solviaAiInput');
        if (inp) setTimeout(function () { inp.focus(); }, 120);
      }
    });

    document.getElementById('solviaAiClose').addEventListener('click', function () { panel.classList.remove('open'); });
    document.getElementById('solviaAiReset').addEventListener('click', resetChat);

    document.getElementById('solviaAiChips').addEventListener('click', function (e) {
      var chip = e.target.closest('.solvia-ai-chip');
      if (chip) ask(chip.getAttribute('data-q') || chip.textContent);
    });

    document.getElementById('solviaAiForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var inp = document.getElementById('solviaAiInput');
      if (!inp) return;
      var val = inp.value.trim();
      if (!val) return;
      inp.value = '';
      ask(val);
    });

    panel.addEventListener('click', function (e) {
      var link = e.target.closest('.solvia-ai-action-link');
      if (!link) return;
      var docId = link.getAttribute('data-ai-doc');
      if (docId) renderChecklist(docId);
      if (String(link.getAttribute('href') || '').indexOf('#') === 0) {
        panel.classList.remove('open');
      }
    });

    updateAiWidgetConfig();
  }

  function updateAiWidgetConfig() {
    var fab = document.getElementById('solviaAiFab');
    var panel = document.getElementById('solviaAiPanel');
    var lbl = document.getElementById('solviaAiFabLabel');
    var title = document.getElementById('solviaAiPanelTitle');
    if (lbl) lbl.textContent = aiConfig.badgeText || 'Aks Solvia';
    if (title) title.textContent = aiConfig.name || 'Aks Solvia — AKS ENTERPRISES';
    if (fab) fab.style.display = aiConfig.enabled === false ? 'none' : 'inline-flex';
    if (panel && aiConfig.enabled === false) panel.classList.remove('open');
  }

  initAiWidget();

  /* ---------- Master Render ---------- */
  function renderAll() {
    var b = siteData.brand || {};
    var h = siteData.hero || {};
    var c = siteData.contact || {};
    var logoPath = safeUrl(b.logo || 'assets/solvia-logo.png');
    var parentHref = resolveParentHubHref(c.domainUrl || (siteData.unitsSection && siteData.unitsSection.parentUrl));
    var parentLabel = c.domainText || (siteData.unitsSection && siteData.unitsSection.parentDomain) || 'aksempire.com';

    /* Header & Logos (SEO document.title is intentionally preserved from index.html) */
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

    var hCta = document.getElementById('headerCta');
    if (hCta) {
      if (b.headerCtaText) hCta.textContent = b.headerCtaText;
      if (b.headerCtaLink) hCta.href = safeUrl(b.headerCtaLink);
    }

    /* Menu (preserves data-i18n for working EN/HI toggle) */
    if (Array.isArray(siteData.menu) && siteData.menu.length) {
      var navMenu = document.getElementById('navMenu');
      var visMenu = siteData.menu.filter(function (m) { return m && m.visible !== false && m.label; });
      var hrefI18nMap = {
        '#services': 'navServices', '#about': 'navAbout', '#emi': 'navEmi',
        '#checklist': 'navDocs', '#team': 'navTeam', '#units': 'navUnits', '#contact': 'navContact'
      };
      navMenu.innerHTML = visMenu.map(function (m) {
        var href = safeUrl(m.href);
        var ext = /^https?:\/\//i.test(href) ? ' target="_blank" rel="noopener"' : '';
        var i18nKey = m.i18n || hrefI18nMap[String(m.href || '').trim().toLowerCase()] || '';
        var i18nAttr = i18nKey ? ' data-i18n="' + esc(i18nKey) + '"' : '';
        return '<a href="' + esc(href) + '"' + i18nAttr + ext + '>' + esc(m.label) + '</a>';
      }).join('');
      navMenu.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
          navMenu.classList.remove('open');
          document.getElementById('menuToggle').classList.remove('open');
          document.getElementById('menuToggle').setAttribute('aria-expanded', 'false');
        });
      });
    }

    /* Hero */
    document.getElementById('heroKicker').textContent = h.kicker || 'AKS ENTERPRISES • AN AKS EMPIRE VENTURE';
    document.getElementById('heroTitle').innerHTML = esc(h.titleLine1 || '') + '<br>' + esc(h.titleLine2 || '') + ' <span>' + esc(h.titleHighlight || '') + '</span>';
    document.getElementById('heroLead').textContent = h.description || '';
    document.getElementById('heroBtnPrimary').textContent = h.primaryBtnText || 'Explore Services';
    document.getElementById('heroBtnPrimary').href = safeUrl(h.primaryBtnLink || '#services');
    document.getElementById('heroBtnSecondary').textContent = h.secondaryBtnText || 'Document Checklist';
    document.getElementById('heroBtnSecondary').href = safeUrl(h.secondaryBtnLink || '#checklist');
    document.getElementById('heroCardBadge').textContent = h.cardBadge || 'FLAGSHIP SERVICE HUB • AKS ENTERPRISES';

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

    /* Ticker */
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
    document.getElementById('aboutKicker').textContent = ab.kicker || 'ABOUT SOLVIA • AN AKS EMPIRE VENTURE';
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

    /* Our Units & Parent Card (display aksempire.com, open GitHub Hub URL) */
    var us = siteData.unitsSection || {};
    var uParentHref = resolveParentHubHref(us.parentUrl || parentHref);
    var uParentLabel = us.parentDomain || parentLabel;
    document.getElementById('unitsKicker').textContent = us.kicker || '';
    document.getElementById('unitsTitle').innerHTML = esc(us.titlePlain || 'Our') + ' <em>' + esc(us.titleEm || 'Units') + '</em>';
    document.getElementById('unitsDesc').textContent = us.description || '';
    document.getElementById('parentDomainPill').textContent = uParentLabel;
    document.getElementById('parentDomainPill').href = uParentHref;
    document.getElementById('parentBadge').textContent = us.parentBadge || '';
    document.getElementById('parentName').textContent = us.parentName || 'AKS EMPIRE';
    document.getElementById('parentSub').textContent = us.parentSub || 'ONE EMPIRE, INFINITE SOLUTION';
    document.getElementById('parentDesc').textContent = us.parentDesc || '';
    document.getElementById('parentDomainText').textContent = uParentLabel;
    document.getElementById('parentPortalBtn').href = uParentHref;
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
        + (u.flagship ? '<span class="flagship-pill">' + esc(u.badgeText || 'FLAGSHIP SHOP') + '</span>' : '')
        + '</div>'
        + '<div class="unit-logo-row">' + logoHtml + '<div><h3>' + esc(u.name) + '</h3><div class="unit-sub">' + esc(u.subtitle || '') + '</div></div></div>'
        + '<p>' + esc(u.description || '') + '</p>'
        + '<div class="unit-foot">' + footHtml + '</div>'
        + '</article>';
    }).join('');
    uGrid.querySelectorAll('.unit-fb-img').forEach(attachLogoFallback);

    /* Footer Clean 2-Column Units Grid */
    var fUnits = document.getElementById('footerUnitsList');
    if (fUnits) {
      fUnits.classList.add('solvia-footer-units-grid');
      fUnits.innerHTML = (siteData.units || []).map(function (u) {
        var meta = getUnitShortMeta(u);
        var href = u.link ? safeUrl(u.link) : '#top';
        var isExt = /^https?:\/\//i.test(href);
        return '<li>'
          + '<a class="solvia-unit-mini-card" href="' + esc(href) + '"' + (isExt ? ' target="_blank" rel="noopener"' : '') + '>'
          + '<div class="solvia-um-top"><span class="solvia-um-ico">' + meta.icon + '</span><span class="solvia-um-name">' + esc(u.name || 'UNIT') + '</span></div>'
          + '<div class="solvia-um-bottom"><span class="solvia-um-sub">' + esc(meta.sub) + '</span><span class="solvia-um-arrow" aria-hidden="true">→</span></div>'
          + '</a>'
          + '</li>';
      }).join('');
    }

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
    var waHref = 'https://wa.me/' + waNum + '?text=' + encodeURIComponent('Hello SOLVIA by AKS Enterprises (An AKS EMPIRE Venture), I need help with a service.');
    var emailVal = c.email || 'empiresaks@gmail.com';

    document.getElementById('docPhoneLink').href = 'tel:' + cleanTel;
    document.getElementById('docPhoneLink').textContent = 'Enquiry & Booking: ' + (c.phoneDisplay || '+91 78048 72610');
    document.getElementById('docWaBtn').href = waHref;
    document.getElementById('contactPhoneCard').href = 'tel:' + cleanTel;
    document.getElementById('contactPhoneText').textContent = c.phoneDisplay || '+91 78048 72610';
    document.getElementById('contactWaBtn').href = waHref;

    var cEmailLink = document.getElementById('contactEmailLink');
    if (cEmailLink) {
      cEmailLink.href = 'mailto:' + emailVal;
      cEmailLink.textContent = emailVal;
    }

    document.getElementById('contactOfficeText').textContent = c.office || 'Ward No. 09, Govindgarh, Rewa (M.P.)';
    document.getElementById('contactMapLink').href = safeUrl(c.mapUrl || 'https://maps.google.com/?q=Govindgarh,Rewa,Madhya+Pradesh');
    document.getElementById('contactDomainLink').textContent = parentLabel;
    document.getElementById('contactDomainLink').href = parentHref;

    document.getElementById('footerOffice').textContent = c.office || 'Ward No. 09, Govindgarh, Rewa (M.P.)';
    document.getElementById('footerPhone').href = 'tel:' + cleanTel;
    document.getElementById('footerPhone').textContent = 'Enquiry & Booking: ' + (c.phoneDisplay || '+91 78048 72610');

    var fEmail = document.getElementById('footerEmail');
    if (fEmail) {
      fEmail.href = 'mailto:' + emailVal;
      fEmail.textContent = emailVal;
    }

    document.getElementById('footerWa').href = waHref;
    document.getElementById('footerDomain').textContent = parentLabel;
    document.getElementById('footerDomain').href = parentHref;

    var fBadgeLink = document.getElementById('footerParentBadgeLink');
    if (fBadgeLink) fBadgeLink.href = parentHref;

    document.getElementById('footerAbout').textContent = c.footerAbout || '';
    document.getElementById('footerCopyright').textContent = c.footerCopyright || 'SOLVIA — AKS ENTERPRISES | An AKS EMPIRE Venture. All Rights Reserved.';

    var waFab = document.getElementById('waFab');
    if (waFab) waFab.href = waHref;

    renderFooterSocialBar(c.socials, !!c.hideEmptySocials);

    /* Sync Aks Solvia AI Assistant Config */
    if (siteData.assistant && typeof siteData.assistant === 'object') {
      aiConfig.enabled = siteData.assistant.enabled !== false;
      if (siteData.assistant.name) aiConfig.name = siteData.assistant.name;
      if (siteData.assistant.badgeText) aiConfig.badgeText = siteData.assistant.badgeText;
      if (siteData.assistant.welcome) aiConfig.welcome = siteData.assistant.welcome;
      updateAiWidgetConfig();
    }

    if (currentLang !== 'en') applyLanguage(currentLang);
  }

  function applyLanguage(lang) {
    currentLang = lang;
    var d = I18N[lang] || I18N.en;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (d[k]) el.textContent = d[k];
    });
    var btn = document.getElementById('langToggle');
    if (btn) btn.textContent = lang === 'en' ? 'हिन्दी' : 'English';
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

    /* Load solvia-data.json (only applies if Firestore has not already loaded) */
    if (typeof fetch === 'function') {
      fetch('./solvia-data.json?t=' + Date.now(), { cache: 'no-store' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) {
          if (!j || firestoreLoaded) return;
          var lts = localObj && localObj.updatedAt ? Number(localObj.updatedAt) : 0;
          var fts = j.updatedAt ? Number(j.updatedAt) : 0;
          if (!localObj || fts >= lts) {
            siteData = mergeDefaults(j);
            renderAll();
          }
        })
        .catch(function () {});
    }

    /* Firestore has highest priority */
    if (hasFirebase()) {
      try {
        if (!firebase.apps.length) firebase.initializeApp(window.SOLVIA_FIREBASE_CONFIG);
        firebase.firestore().collection('siteContent').doc('solvia').get()
          .then(function (doc) {
            if (doc.exists && doc.data()) {
              firestoreLoaded = true;
              siteData = mergeDefaults(doc.data());
              try { localStorage.setItem(STORAGE_KEY, JSON.stringify(siteData)); } catch (e) {}
              renderAll();
            }
          })
          .catch(function (err) {
            console.warn('Solvia Firebase live load error:', err);
          });
      } catch (e) {
        console.warn('Solvia Firebase init error:', e);
      }
    }
  }

  /* ---------- Event Bindings ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  var menuToggle = document.getElementById('menuToggle');
  var navMenu = document.getElementById('navMenu');
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', function () {
      var open = navMenu.classList.toggle('open');
      menuToggle.classList.toggle('open', open);
      menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  var langBtn = document.getElementById('langToggle');
  if (langBtn) {
    langBtn.addEventListener('click', function () {
      applyLanguage(currentLang === 'en' ? 'hi' : 'en');
    });
  }

  var searchEl = document.getElementById('serviceSearch');
  if (searchEl) searchEl.addEventListener('input', renderServices);

  ['loanAmount', 'loanRate', 'loanTenure'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener('input', updateEmi);
  });

  var emiApply = document.getElementById('emiApplyBtn');
  if (emiApply) {
    emiApply.addEventListener('click', function () {
      var amt = document.getElementById('loanAmountVal').textContent;
      var emi = document.getElementById('emiMonthly').textContent;
      var ten = document.getElementById('loanTenureVal').textContent;
      document.getElementById('bkNote').value = 'Loan Enquiry: Amount ' + amt + ' for ' + ten + ' (Est. EMI ' + emi + '/month).';
      preselectBookingService('Personal, Business & Mudra Loans');
    });
  }

  var docSelEl = document.getElementById('docServiceSelect');
  if (docSelEl) {
    docSelEl.addEventListener('change', function (e) {
      renderChecklist(e.target.value);
    });
  }

  var copyBtn = document.getElementById('copyChecklistBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var title = document.getElementById('activeChecklistName').textContent;
      var items = Array.prototype.map.call(document.querySelectorAll('#docItemsList span'), function (s, idx) {
        return (idx + 1) + '. ' + s.textContent;
      });
      var text = 'SOLVIA (AKS Enterprises — An AKS EMPIRE Venture) Document Checklist — ' + title + '\n' + items.join('\n');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text);
      }
      copyBtn.textContent = 'Copied!';
      setTimeout(function () { copyBtn.textContent = 'Copy Checklist'; }, 1800);
    });
  }

  var bkForm = document.getElementById('bookingForm');
  if (bkForm) {
    bkForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('bkName').value.trim();
      var phone = document.getElementById('bkPhone').value.trim();
      var srv = document.getElementById('bkService').value;
      var note = document.getElementById('bkNote').value.trim();
      if (!name || !phone || !note) return;

      var waNum = String((siteData.contact && siteData.contact.whatsapp) || '917804872610').replace(/\D/g, '');
      var lines = [
        '*SOLVIA (AKS ENTERPRISES) — SERVICE BOOKING REQUEST*',
        '*Name:* ' + name,
        '*Mobile:* ' + phone,
        '*Service:* ' + srv,
        '*Details:* ' + note
      ];
      window.open('https://wa.me/' + waNum + '?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
    });
  }

  loadCmsData();
})();
