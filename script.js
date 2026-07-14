/* ============================================================
   NestMate — Premium Roommate Finder
   Client-Side Application Logic
   ============================================================ */

'use strict';

// ── Constants ───────────────────────────────────────────────
const STORAGE_KEY = 'vit_hostel_allocation_v1';
const MY_LISTINGS_KEY = 'myListings';
const LIFESTYLE_OPTIONS = [
  'Non-Smoker', 'Early Bird', 'Pet Friendly', 'Student',
  'Working Professional', 'Vegetarian', 'Gym Enthusiast', 'Night Owl'
];

// ── Seed Data ───────────────────────────────────────────────
const SEED_LISTINGS = [
  {
    id: 1720900000001,
    type: 'hosting',
    name: 'Atrik Samanta (23BAI1042)',
    age: 21,
    gender: 'Male',
    location: 'Men\'s Q & R Block (DLX AC)',
    rent: 0,
    roomType: '2-Bed DLX AC / Non-AC',
    description: 'We have 1 bed vacancy in our 2-Bed DLX AC room allocation group for Q Block! My current roommate and I both have 9.1+ CGPA so we get early hostel counseling slots tomorrow morning. Looking for a clean VIT CSE / AI&ML student with similar habits.',
    phone: '7001913750',
    email: 'atrik.samanta2023@vitstudent.ac.in',
    lifestyle: ['Non-Smoker', 'Night Owl Coder', 'FFCS Same Slots', 'VIT Gym Enthusiast'],
    postedDate: '2026-07-14T10:30:00.000Z',
    avatar: ''
  },
  {
    id: 1720900000002,
    type: 'looking',
    name: 'Ananya Sharma (23BCE0891)',
    age: 20,
    gender: 'Female',
    location: 'Ladies E & F Block (DLX AC)',
    rent: 0,
    roomType: '3-Bed AC / Non-AC',
    description: '3rd Year B.Tech CSE student seeking a 3-Bed DLX AC room group in E or F Block for upcoming hostel allocation. I have an 8.85 CGPA, keep my study desk organized, and wake up for 8 AM classes. Let\'s team up!',
    phone: '9876543210',
    email: 'ananya.sharma2023@vitstudent.ac.in',
    lifestyle: ['Quiet Study Vibe', 'Vegetarian Only', 'Morning 8 AM Classes', 'Clean & Tidy'],
    postedDate: '2026-07-14T14:15:00.000Z',
    avatar: ''
  },
  {
    id: 1720900000003,
    type: 'hosting',
    name: 'Rohan Mehta (22BIT0412)',
    age: 22,
    gender: 'Male',
    location: 'Men\'s S & T Block (AC/Non-AC)',
    rent: 0,
    roomType: '4-Bed AC / Non-AC',
    description: 'We are three 4th-year IT guys selecting a 4-Bed AC Room in S Block during hostel counseling. Need 1 more chill VITian to complete our room of 4! We play games on weekends and use headphones during study hours.',
    phone: '9988776655',
    email: 'rohan.mehta2022@vitstudent.ac.in',
    lifestyle: ['Morning 8 AM Classes', 'VIT Gym Enthusiast', 'Non-Smoker', 'Clean & Tidy'],
    postedDate: '2026-07-13T08:00:00.000Z',
    avatar: ''
  },
  {
    id: 1720900000004,
    type: 'looking',
    name: 'Sneha Iyer (24BCE1105)',
    age: 19,
    gender: 'Female',
    location: 'Ladies G & H Block',
    rent: 0,
    roomType: '2-Bed DLX AC / Non-AC',
    description: '2nd Year CSE student looking for a friendly female roommate to form a 2-Bed group for G or H Block counseling. I don\'t smoke, keep things super clean, and prefer quiet study hours during CAT/FAT weeks.',
    phone: '9871234567',
    email: 'sneha.iyer2024@vitstudent.ac.in',
    lifestyle: ['FFCS Same Slots', 'Vegetarian Only', 'Non-Smoker', 'Quiet Study Vibe'],
    postedDate: '2026-07-14T17:45:00.000Z',
    avatar: ''
  },
  {
    id: 1720900000005,
    type: 'hosting',
    name: 'Aditya Verma (23BME0219)',
    age: 21,
    gender: 'Male',
    location: 'Men\'s L, M, N & P Block',
    rent: 0,
    roomType: '6-Bed Shared Room / Flat',
    description: 'We have 2 empty beds in our 6-Bed Non-AC room group in N Block! Great vibes, very friendly mechanical and tech crowd, no strict curfew hassles inside block. Looking for roommates who respect personal space.',
    phone: '9090909090',
    email: 'aditya.verma2023@vitstudent.ac.in',
    lifestyle: ['Night Owl Coder', 'Weekend Outings', 'Non-Smoker'],
    postedDate: '2026-07-12T11:20:00.000Z',
    avatar: ''
  },
  {
    id: 1720900000006,
    type: 'hosting',
    name: 'Kavita Nair (22BEE0188)',
    age: 22,
    gender: 'Female',
    location: 'VIT Apartment Type Hostels',
    rent: 0,
    roomType: '6-Bed Shared Room / Flat',
    description: '1 vacancy in our 6-Bed Apartment Style Ladies Hostel! We have attached bathroom and kitchenette setup. Seeking a final year girl with clean habits who sleeps by 11 PM.',
    phone: '9812345678',
    email: 'kavita.nair2022@vitstudent.ac.in',
    lifestyle: ['Vegetarian Only', 'Morning 8 AM Classes', 'Quiet Study Vibe', 'No Guests / Strict Rules'],
    postedDate: '2026-07-14T09:00:00.000Z',
    avatar: ''
  },
  {
    id: 1720900000007,
    type: 'looking',
    name: 'Vikram Singh (24BEE0921)',
    age: 19,
    gender: 'Male',
    location: 'Men\'s Q & R Block (DLX AC)',
    rent: 0,
    roomType: '2-Bed DLX AC / Non-AC',
    description: '2nd Year EEE student looking to partner up for a 2-Bed DLX AC room in Q or R Block. My CGPA is 9.04 so we can pick prime upper-floor rooms during online room counseling! I hit the VIT gym daily.',
    phone: '9765432100',
    email: 'vikram.singh2024@vitstudent.ac.in',
    lifestyle: ['Night Owl Coder', 'VIT Gym Enthusiast', 'Non-Smoker', 'Clean & Tidy'],
    postedDate: '2026-07-11T20:30:00.000Z',
    avatar: ''
  },
  {
    id: 1720900000008,
    type: 'looking',
    name: 'Diya Chatterjee (23BAI0511)',
    age: 20,
    gender: 'Female',
    location: 'Ladies E & F Block (DLX AC)',
    rent: 0,
    roomType: '4-Bed AC / Non-AC',
    description: 'Seeking a 4-Bed AC room group in E/F Block. I am in CSE AI&ML, keep common areas tidy, and want flatmates/roommates who want to coordinate FFCS morning theory slots together.',
    phone: '9654321098',
    email: 'diya.chatterjee2023@vitstudent.ac.in',
    lifestyle: ['FFCS Same Slots', 'Quiet Study Vibe', 'Non-Smoker', 'Clean & Tidy'],
    postedDate: '2026-07-14T06:00:00.000Z',
    avatar: ''
  }
];

// ── Utility Helpers ─────────────────────────────────────────

/**
 * Generate a deterministic HSL colour string from a name.
 * Hashes each char-code to produce a hue, keeps saturation/lightness pleasant.
 */
function avatarColor(name) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const hue = ((hash % 360) + 360) % 360;
  return `hsl(${hue}, 65%, 55%)`;
}

/** Return uppercase initials (max 2 chars) for a name. */
function initials(name) {
  return name
    .trim()
    .split(/\s+/)
    .map(w => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

/** Produce a CSS linear-gradient unique to a listing id. */
function cardGradient(id) {
  const h1 = ((id * 137) % 360 + 360) % 360;
  const h2 = (h1 + 40) % 360;
  return `linear-gradient(135deg, hsl(${h1},70%,62%) 0%, hsl(${h2},80%,52%) 100%)`;
}

/** Format free badge status */
function formatRent(n) {
  return '✨ Free Match';
}

/** Return a human-readable relative-time string. */
function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const secs = Math.floor(diff / 1000);
  if (secs < 60) return 'Just now';
  const mins = Math.floor(secs / 60);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  return `${months}mo ago`;
}

/** Sanitise user-supplied text to avoid injection. */
function esc(str) {
  const el = document.createElement('span');
  el.textContent = str;
  return el.innerHTML;
}

// ── Storage Helpers ─────────────────────────────────────────

function loadListings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveListings(listings) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(listings));
}

function getMyListings() {
  try {
    const raw = sessionStorage.getItem(MY_LISTINGS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function addMyListing(id) {
  const mine = getMyListings();
  if (!mine.includes(id)) {
    mine.push(id);
    sessionStorage.setItem(MY_LISTINGS_KEY, JSON.stringify(mine));
  }
}

function removeMyListing(id) {
  const mine = getMyListings().filter(x => x !== id);
  sessionStorage.setItem(MY_LISTINGS_KEY, JSON.stringify(mine));
}

// ── Toast System ────────────────────────────────────────────

function showToast(message, type = 'success') {
  const colorMap = { success: '#10b981', error: '#ef4444', info: '#6366f1' };
  const iconMap = {
    success: '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg>',
    error: '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M15 9l-6 6M9 9l6 6"/></svg>',
    info: '<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>'
  };

  const toast = document.createElement('div');
  toast.className = 'toast toast--' + type;
  toast.setAttribute('role', 'alert');
  Object.assign(toast.style, {
    position: 'fixed',
    bottom: '24px',
    right: '24px',
    minWidth: '280px',
    maxWidth: '400px',
    padding: '14px 20px',
    borderRadius: '12px',
    background: '#fff',
    color: '#1e293b',
    boxShadow: '0 8px 30px rgba(0,0,0,.15)',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    fontSize: '14px',
    fontFamily: 'inherit',
    borderLeft: `4px solid ${colorMap[type] || colorMap.info}`,
    zIndex: '10000',
    opacity: '0',
    transform: 'translateY(20px)',
    transition: 'opacity .3s, transform .3s'
  });

  toast.innerHTML = `
    <span style="color:${colorMap[type] || colorMap.info};flex-shrink:0">${iconMap[type] || iconMap.info}</span>
    <span style="flex:1">${esc(message)}</span>
  `;

  document.body.appendChild(toast);

  // Trigger enter animation
  requestAnimationFrame(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateY(0)';
  });

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(20px)';
    toast.addEventListener('transitionend', () => toast.remove(), { once: true });
    // Fallback removal
    setTimeout(() => { if (toast.parentNode) toast.remove(); }, 400);
  }, 3000);
}

// ── Modal Helpers ───────────────────────────────────────────

function openModal(modalEl) {
  if (!modalEl) return;
  modalEl.classList.add('active');
  document.body.style.overflow = 'hidden';
  // Focus trap — focus the first focusable element
  requestAnimationFrame(() => {
    const focusable = modalEl.querySelector('input, button, select, textarea, [tabindex]');
    if (focusable) focusable.focus();
  });
}

function closeModal(modalEl) {
  if (!modalEl) return;
  modalEl.classList.remove('active');
  document.body.style.overflow = '';
}

function closeAllModals() {
  document.querySelectorAll('.modal.active').forEach(m => closeModal(m));
}

// ── Main Application ────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  // ── DOM References ──────────────────────────────────────
  const listingsGrid    = document.getElementById('listingsGrid');
  const filterLocation  = document.getElementById('filterLocation');
  const filterType      = document.getElementById('filterType');
  const filterGender    = document.getElementById('filterGender');
  const filterSearch    = document.getElementById('filterSearch');
  const postModal       = document.getElementById('postModal');
  const contactModal    = document.getElementById('contactModal');
  const detailModal     = document.getElementById('detailModal');
  const postForm        = document.getElementById('postForm');
  const fabPost         = document.getElementById('fabPost');
  const navPost         = document.getElementById('navPost');
  const statsBar        = document.getElementById('statsBar');
  const navbar          = document.querySelector('.navbar');
  const menuToggle      = document.querySelector('.menu-toggle');
  const navLinks        = document.querySelector('.nav-links');

  // ── State ───────────────────────────────────────────────
  let listings = [];

  // ── Initialisation ──────────────────────────────────────
  function init() {
    let stored = loadListings();
    // Auto-migrate if stored listings still contain old generic Indian cities or non-VIT areas
    if (stored && stored.some(l => ['Kolkata', 'Bangalore', 'Delhi', 'Mumbai', 'Chennai', 'Hyderabad', 'Pune'].includes(l.location))) {
      stored = null;
      localStorage.removeItem(STORAGE_KEY);
    }

    if (stored && stored.length > 0) {
      listings = stored;
    } else {
      listings = SEED_LISTINGS.map(l => ({ ...l, avatar: avatarColor(l.name) }));
      saveListings(listings);
    }

    renderListings(applyFilters());
    updateStats();
    setupListeners();
    initScrollAnimations();
    animateCounters();
  }

  // ── Filter Logic ────────────────────────────────────────
  function applyFilters() {
    let result = [...listings];

    // Location
    const loc = filterLocation ? filterLocation.value : 'all';
    if (loc && loc !== 'All' && loc !== 'all') {
      result = result.filter(l => l.location === loc);
    }

    // Type
    const type = filterType ? filterType.value : 'all';
    if (type && type !== 'All' && type !== 'all') {
      const t = type.toLowerCase();
      result = result.filter(l => l.type === t);
    }

    // Gender
    const gender = filterGender ? filterGender.value : 'all';
    if (gender && gender !== 'All' && gender !== 'all') {
      result = result.filter(l => l.gender === gender || l.gender === 'Any');
    }

    // Text search
    const q = filterSearch ? filterSearch.value.trim().toLowerCase() : '';
    if (q) {
      result = result.filter(l =>
        l.name.toLowerCase().includes(q) ||
        l.location.toLowerCase().includes(q) ||
        l.description.toLowerCase().includes(q)
      );
    }

    // Sort: newest first
    result.sort((a, b) => new Date(b.postedDate) - new Date(a.postedDate));

    return result;
  }

  // ── Render Listings ─────────────────────────────────────
  function renderListings(filteredList) {
    if (!listingsGrid) return;
    listingsGrid.innerHTML = '';

    if (!filteredList || filteredList.length === 0) {
      listingsGrid.innerHTML = `
        <div class="empty-state" style="grid-column:1/-1;text-align:center;padding:60px 20px;">
          <svg width="64" height="64" fill="none" stroke="#94a3b8" stroke-width="1.5" viewBox="0 0 24 24" style="margin:0 auto 16px">
            <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1h-2z"/>
          </svg>
          <h3 style="font-size:1.25rem;color:#475569;margin-bottom:8px;">No listings found</h3>
          <p style="color:#94a3b8;font-size:.95rem;">Try adjusting your filters or post a new listing!</p>
        </div>`;
      return;
    }

    filteredList.forEach((listing, idx) => {
      const card = document.createElement('div');
      card.className = 'listing-card';
      card.style.animationDelay = `${idx * 80}ms`;
      card.style.animation = 'fadeInUp 0.5s ease forwards';
      card.style.opacity = '0';

      const isHosting = listing.type === 'hosting';
      const title = isHosting
        ? `${esc(listing.name)}'s Room`
        : `${esc(listing.name)} needs a room`;
      const badgeClass = isHosting ? 'badge--hosting' : 'badge--looking';
      const badgeText  = isHosting ? 'Hosting' : 'Looking';

      const tagsHTML = (listing.lifestyle || [])
        .slice(0, 4)
        .map(t => `<span class="listing-tag">${esc(t)}</span>`)
        .join('');

      const color = listing.avatar || avatarColor(listing.name);

      card.innerHTML = `
        <div class="listing-img" style="background:${cardGradient(listing.id)};position:relative;height:160px;border-radius:12px 12px 0 0;display:flex;align-items:flex-end;padding:16px;">
          <span class="listing-badge ${badgeClass}">${badgeText}</span>
        </div>
        <div class="listing-body" style="padding:20px;">
          <h3 class="listing-title" style="font-size:1.1rem;font-weight:700;margin-bottom:6px;color:#1e293b;">${title}</h3>
          <p class="listing-location" style="font-size:.85rem;color:#64748b;margin-bottom:8px;display:flex;align-items:center;gap:4px;">
            <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"/><circle cx="12" cy="11" r="3"/></svg>
            ${esc(listing.location)}
          </p>
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;flex-wrap:wrap;gap:6px;">
            <span style="font-size:.85rem;font-weight:700;color:#6366f1;background:rgba(99,102,241,0.1);padding:4px 10px;border-radius:6px;display:inline-flex;align-items:center;gap:4px;">🛏️ ${esc(listing.roomType)}</span>
            <span style="font-size:.8rem;font-weight:700;color:#10b981;">✨ Free Counseling Match</span>
          </div>
          <div class="listing-tags" style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:16px;">${tagsHTML}</div>
          <div class="listing-footer" style="display:flex;align-items:center;justify-content:space-between;">
            <div style="display:flex;align-items:center;gap:8px;">
              <span class="avatar-circle" style="width:32px;height:32px;border-radius:50%;background:${color};color:#fff;display:flex;align-items:center;justify-content:center;font-size:.75rem;font-weight:700;">${initials(listing.name)}</span>
              <span style="font-size:.8rem;color:#64748b;">${esc(listing.name.split(' ')[0])}</span>
            </div>
            <button class="btn-contact" data-listing-id="${listing.id}" style="padding:8px 16px;background:#6366f1;color:#fff;border:none;border-radius:8px;font-size:.8rem;font-weight:600;cursor:pointer;transition:background .2s;">Contact</button>
          </div>
        </div>`;

      // Card click → detail modal (but not if clicking contact button)
      card.addEventListener('click', (e) => {
        if (e.target.closest('.btn-contact')) return;
        showDetailModal(listing);
      });

      // Contact button
      card.querySelector('.btn-contact').addEventListener('click', (e) => {
        e.stopPropagation();
        showContactModal(listing);
      });

      listingsGrid.appendChild(card);
    });
  }

  // ── Stats ───────────────────────────────────────────────
  function updateStats() {
    if (!statsBar) return;

    const total   = listings.length;
    const hosts   = listings.filter(l => l.type === 'hosting').length;
    const looking = listings.filter(l => l.type === 'looking').length;
    const cities  = new Set(listings.map(l => l.location)).size;

    const counters = statsBar.querySelectorAll('[data-stat]');
    counters.forEach(el => {
      const key = el.dataset.stat;
      let value = 0;
      switch (key) {
        case 'total':   value = total;   break;
        case 'hosts':   value = hosts;   break;
        case 'looking': value = looking; break;
        case 'cities':  value = cities;  break;
      }
      el.setAttribute('data-target', value);
    });
  }

  function animateCounters() {
    const counters = document.querySelectorAll('[data-stat]');
    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-target'), 10) || 0;
      const duration = 1200;
      const start = performance.now();

      function step(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        // Ease-out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        counter.textContent = Math.round(target * eased);
        if (progress < 1) requestAnimationFrame(step);
      }

      requestAnimationFrame(step);
    });
  }

  // ── Detail Modal ────────────────────────────────────────
  function showDetailModal(listing) {
    if (!detailModal) return;

    const isHosting = listing.type === 'hosting';
    const title = isHosting
      ? `${esc(listing.name)}'s Room`
      : `${esc(listing.name)} needs a room`;

    const tagsHTML = (listing.lifestyle || [])
      .map(t => `<span class="listing-tag">${esc(t)}</span>`)
      .join('');

    const postedFormatted = new Date(listing.postedDate).toLocaleDateString('en-IN', {
      year: 'numeric', month: 'long', day: 'numeric'
    });

    const myListings = getMyListings();
    const isMine = myListings.includes(listing.id);

    const detailBody = detailModal.querySelector('.modal-body') || detailModal;

    detailBody.innerHTML = `
      <div style="background:${cardGradient(listing.id)};height:180px;border-radius:12px;margin-bottom:24px;display:flex;align-items:flex-end;padding:20px;position:relative;">
        <span class="listing-badge ${isHosting ? 'badge--hosting' : 'badge--looking'}" style="position:absolute;top:16px;right:16px;">${isHosting ? 'Hosting' : 'Looking'}</span>
        <h2 style="color:#fff;font-size:1.5rem;text-shadow:0 2px 8px rgba(0,0,0,.25);margin:0;">${title}</h2>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:20px;">
        <div class="detail-chip">
          <svg width="16" height="16" fill="none" stroke="#6366f1" stroke-width="2" viewBox="0 0 24 24"><path d="M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"/><circle cx="12" cy="11" r="3"/></svg>
          <span>${esc(listing.location)}</span>
        </div>
        <div class="detail-chip">
          <svg width="16" height="16" fill="none" stroke="#10b981" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          <span style="color:#10b981;font-weight:700;">Free Match (No Price)</span>
        </div>
        <div class="detail-chip">
          <svg width="16" height="16" fill="none" stroke="#6366f1" stroke-width="2" viewBox="0 0 24 24"><path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
          <span>${esc(listing.gender)}, ${listing.age} yrs</span>
        </div>
        <div class="detail-chip">
          <svg width="16" height="16" fill="none" stroke="#6366f1" stroke-width="2" viewBox="0 0 24 24"><path d="M3 12l2-2m0 0l7-7 7 7m-9 4v6a1 1 0 001 1h3"/></svg>
          <span>${esc(listing.roomType)} Room</span>
        </div>
      </div>

      <h4 style="font-size:.9rem;font-weight:700;color:#334155;margin-bottom:8px;">Description</h4>
      <p style="font-size:.9rem;color:#64748b;line-height:1.7;margin-bottom:20px;">${esc(listing.description)}</p>

      <h4 style="font-size:.9rem;font-weight:700;color:#334155;margin-bottom:8px;">Lifestyle</h4>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:20px;">${tagsHTML}</div>

      <p style="font-size:.75rem;color:#94a3b8;margin-bottom:24px;">Posted on ${postedFormatted} · ${timeAgo(listing.postedDate)}</p>

      <div style="display:flex;gap:12px;flex-wrap:wrap;">
        <button id="detailContactBtn" style="flex:1;padding:12px;background:#6366f1;color:#fff;border:none;border-radius:10px;font-size:.95rem;font-weight:600;cursor:pointer;">Contact ${esc(listing.name.split(' ')[0])}</button>
        ${isMine ? `<button id="detailDeleteBtn" style="padding:12px 20px;background:#fee2e2;color:#ef4444;border:none;border-radius:10px;font-size:.95rem;font-weight:600;cursor:pointer;">Delete</button>` : ''}
      </div>
    `;

    // Contact button inside detail
    const contactBtn = detailBody.querySelector('#detailContactBtn');
    if (contactBtn) {
      contactBtn.addEventListener('click', () => {
        closeModal(detailModal);
        showContactModal(listing);
      });
    }

    // Delete button
    const deleteBtn = detailBody.querySelector('#detailDeleteBtn');
    if (deleteBtn) {
      deleteBtn.addEventListener('click', () => {
        deleteListing(listing.id);
        closeModal(detailModal);
      });
    }

    openModal(detailModal);
  }

  // ── Contact Modal ───────────────────────────────────────
  function showContactModal(listing) {
    if (!contactModal) return;

    const contactBody = contactModal.querySelector('.modal-body') || contactModal;

    const cleanPhone = (listing.phone || '').replace(/\D/g, '');
    const whatsappMsg = encodeURIComponent(`Hi ${listing.name}, I saw your listing on NestMate and I'm interested!`);
    const whatsappUrl = cleanPhone ? `https://wa.me/91${cleanPhone}?text=${whatsappMsg}` : '#';

    contactBody.innerHTML = `
      <div style="text-align:center;margin-bottom:24px;">
        <div style="width:64px;height:64px;border-radius:50%;background:${avatarColor(listing.name)};color:#fff;display:flex;align-items:center;justify-content:center;font-size:1.4rem;font-weight:700;margin:0 auto 12px;">
          ${initials(listing.name)}
        </div>
        <h3 style="margin:0 0 4px;font-size:1.2rem;color:#1e293b;">${esc(listing.name)}</h3>
        <p style="margin:0;font-size:.85rem;color:#94a3b8;">${listing.type === 'hosting' ? 'Room Host' : 'Looking for Room'}</p>
      </div>

      ${listing.phone ? `
      <div class="contact-row" style="display:flex;align-items:center;justify-content:space-between;background:#f8fafc;padding:14px 16px;border-radius:10px;margin-bottom:10px;">
        <div style="display:flex;align-items:center;gap:10px;">
          <svg width="18" height="18" fill="none" stroke="#6366f1" stroke-width="2" viewBox="0 0 24 24"><path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
          <span style="font-size:.9rem;color:#334155;">${esc(listing.phone)}</span>
        </div>
        <button class="btn-copy" data-copy="${esc(listing.phone)}" style="padding:6px 14px;background:#e0e7ff;color:#6366f1;border:none;border-radius:6px;font-size:.75rem;font-weight:600;cursor:pointer;">Copy</button>
      </div>` : ''}

      ${listing.email ? `
      <div class="contact-row" style="display:flex;align-items:center;justify-content:space-between;background:#f8fafc;padding:14px 16px;border-radius:10px;margin-bottom:16px;">
        <div style="display:flex;align-items:center;gap:10px;">
          <svg width="18" height="18" fill="none" stroke="#6366f1" stroke-width="2" viewBox="0 0 24 24"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
          <span style="font-size:.9rem;color:#334155;">${esc(listing.email)}</span>
        </div>
        <button class="btn-copy" data-copy="${esc(listing.email)}" style="padding:6px 14px;background:#e0e7ff;color:#6366f1;border:none;border-radius:6px;font-size:.75rem;font-weight:600;cursor:pointer;">Copy</button>
      </div>` : ''}

      ${cleanPhone ? `
      <a href="${whatsappUrl}" target="_blank" rel="noopener noreferrer" style="display:flex;align-items:center;justify-content:center;gap:8px;width:100%;padding:14px;background:#25D366;color:#fff;border:none;border-radius:10px;font-size:.95rem;font-weight:600;cursor:pointer;text-decoration:none;transition:opacity .2s;">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="#fff"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.955 9.955 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18a8 8 0 01-4.293-1.232l-.307-.184-2.87.852.852-2.87-.184-.307A8 8 0 1112 20z"/></svg>
        Chat on WhatsApp
      </a>` : ''}
    `;

    // Copy buttons
    contactBody.querySelectorAll('.btn-copy').forEach(btn => {
      btn.addEventListener('click', async () => {
        const text = btn.getAttribute('data-copy');
        try {
          await navigator.clipboard.writeText(text);
          btn.textContent = 'Copied!';
          showToast('Copied to clipboard', 'success');
          setTimeout(() => { btn.textContent = 'Copy'; }, 2000);
        } catch {
          // Fallback
          const ta = document.createElement('textarea');
          ta.value = text;
          ta.style.cssText = 'position:fixed;left:-9999px';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          ta.remove();
          btn.textContent = 'Copied!';
          showToast('Copied to clipboard', 'success');
          setTimeout(() => { btn.textContent = 'Copy'; }, 2000);
        }
      });
    });

    openModal(contactModal);
  }

  // ── Delete Listing ──────────────────────────────────────
  function deleteListing(id) {
    listings = listings.filter(l => l.id !== id);
    saveListings(listings);
    removeMyListing(id);
    renderListings(applyFilters());
    updateStats();
    animateCounters();
    showToast('Listing deleted successfully', 'info');
  }

  // ── Post Form Submit ────────────────────────────────────
  function handlePostSubmit(e) {
    e.preventDefault();

    const formData = new FormData(postForm);
    const name        = (formData.get('name') || '').trim();
    const age         = parseInt(formData.get('age'), 10);
    const gender      = formData.get('gender');
    const type        = formData.get('type');
    const location    = (formData.get('location') || '').trim();
    const rent        = 0;
    const roomType    = formData.get('roomType');
    const description = (formData.get('description') || '').trim();
    const phone       = (formData.get('phone') || '').trim();
    const email       = (formData.get('email') || '').trim();

    // Collect lifestyle checkboxes
    const lifestyle = [];
    postForm.querySelectorAll('input[name="lifestyle"]:checked').forEach(cb => {
      lifestyle.push(cb.value);
    });

    // ── Validation ──────────────────────────────────────
    const errors = [];
    if (!name || name.length < 2)        errors.push('Name must be at least 2 characters.');
    if (!age || age < 16 || age > 100)   errors.push('Age must be between 16 and 100.');
    if (!gender)                          errors.push('Please select a gender.');
    if (!type)                            errors.push('Please select listing type.');
    if (!location)                        errors.push('Location is required.');
    if (!roomType)                        errors.push('Please select room type.');
    if (!description || description.length < 10) errors.push('Description must be at least 10 characters.');
    if (phone && !/^\d{10}$/.test(phone)) errors.push('Phone must be a 10-digit number.');
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Please enter a valid email.');
    if (!phone && !email)                 errors.push('Provide at least a phone number or email.');

    if (errors.length > 0) {
      showToast(errors[0], 'error');
      return;
    }

    // ── Create Listing ──────────────────────────────────
    const id = Date.now();
    const newListing = {
      id,
      type,
      name,
      age,
      gender,
      location,
      rent,
      roomType,
      description,
      phone,
      email,
      lifestyle,
      postedDate: new Date().toISOString(),
      avatar: avatarColor(name)
    };

    listings.unshift(newListing);
    saveListings(listings);
    addMyListing(id);

    postForm.reset();
    closeModal(postModal);
    renderListings(applyFilters());
    updateStats();
    animateCounters();
    showToast('Your listing has been posted!', 'success');
  }

  // ── Event Listeners ─────────────────────────────────────
  function setupListeners() {
    // Filters
    [filterLocation, filterType, filterGender].forEach(el => {
      if (el) el.addEventListener('change', () => renderListings(applyFilters()));
    });

    if (filterSearch) {
      let debounceTimer;
      filterSearch.addEventListener('input', () => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => renderListings(applyFilters()), 250);
      });
    }

    // Open post modal
    if (fabPost)  fabPost.addEventListener('click', () => openModal(postModal));
    if (navPost)  navPost.addEventListener('click', (e) => { e.preventDefault(); openModal(postModal); });

    // Hero search input & button
    const heroSearch = document.getElementById('heroSearch');
    const heroSearchBtn = document.getElementById('heroSearchBtn');
    if (heroSearch && filterSearch) {
      heroSearch.addEventListener('input', () => {
        filterSearch.value = heroSearch.value;
        renderListings(applyFilters());
      });
    }
    if (heroSearchBtn && heroSearch && filterSearch) {
      heroSearchBtn.addEventListener('click', () => {
        filterSearch.value = heroSearch.value;
        renderListings(applyFilters());
        document.getElementById('listings').scrollIntoView({ behavior: 'smooth' });
      });
    }

    // Hero quick location tags
    document.querySelectorAll('.hero-tag').forEach(tag => {
      tag.addEventListener('click', () => {
        const city = tag.getAttribute('data-city');
        if (filterLocation && city) {
          filterLocation.value = city;
          renderListings(applyFilters());
          document.getElementById('listings').scrollIntoView({ behavior: 'smooth' });
          showToast(`Filtered by ${city}`, 'info');
        }
      });
    });

    // Close modals via .modal-close buttons
    document.querySelectorAll('.modal-close').forEach(btn => {
      btn.addEventListener('click', () => {
        const modal = btn.closest('.modal');
        if (modal) closeModal(modal);
      });
    });

    // Close modal via overlay click
    [postModal, contactModal, detailModal].forEach(modal => {
      if (!modal) return;
      modal.addEventListener('click', (e) => {
        // Only close if clicking the overlay itself (not modal content)
        if (e.target === modal || e.target.classList.contains('modal-overlay')) {
          closeModal(modal);
        }
      });
    });

    // Escape key closes all modals
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAllModals();
    });

    // Post form
    if (postForm) postForm.addEventListener('submit', handlePostSubmit);

    // Mobile menu
    if (menuToggle && navLinks) {
      menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        menuToggle.setAttribute('aria-expanded',
          navLinks.classList.contains('active') ? 'true' : 'false'
        );
      });

      // Close mobile menu when a nav link is clicked
      navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => navLinks.classList.remove('active'));
      });
    }

    // Navbar scroll effect
    if (navbar) {
      let ticking = false;
      window.addEventListener('scroll', () => {
        if (!ticking) {
          requestAnimationFrame(() => {
            navbar.classList.toggle('scrolled', window.scrollY > 50);
            ticking = false;
          });
          ticking = true;
        }
      }, { passive: true });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        const targetId = anchor.getAttribute('href');
        if (targetId === '#') return;
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  // ── Scroll Animations ──────────────────────────────────
  function initScrollAnimations() {
    const animatedEls = document.querySelectorAll('.animate-on-scroll');
    if (!animatedEls.length) return;

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

      animatedEls.forEach(el => observer.observe(el));
    } else {
      // Fallback: just show everything
      animatedEls.forEach(el => el.classList.add('animate-in'));
    }
  }

  // ── Inject Keyframe Animation ───────────────────────────
  function injectStyles() {
    if (document.getElementById('nestmate-dynamic-styles')) return;

    const style = document.createElement('style');
    style.id = 'nestmate-dynamic-styles';
    style.textContent = `
      @keyframes fadeInUp {
        from {
          opacity: 0;
          transform: translateY(24px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      .listing-card {
        cursor: pointer;
        border-radius: 12px;
        overflow: hidden;
        background: #fff;
        box-shadow: 0 1px 3px rgba(0,0,0,.08);
        transition: transform .25s ease, box-shadow .25s ease;
      }
      .listing-card:hover {
        transform: translateY(-4px);
        box-shadow: 0 12px 32px rgba(99,102,241,.15);
      }

      .listing-badge {
        position: absolute;
        top: 14px;
        right: 14px;
        padding: 4px 12px;
        border-radius: 20px;
        font-size: .72rem;
        font-weight: 700;
        letter-spacing: .4px;
        text-transform: uppercase;
      }
      .badge--hosting {
        background: rgba(16,185,129,.9);
        color: #fff;
      }
      .badge--looking {
        background: rgba(245,158,11,.9);
        color: #fff;
      }

      .listing-tag {
        padding: 4px 10px;
        background: #f1f5f9;
        color: #475569;
        border-radius: 20px;
        font-size: .7rem;
        font-weight: 500;
      }

      .detail-chip {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 10px 14px;
        background: #f8fafc;
        border-radius: 8px;
        font-size: .85rem;
        color: #334155;
      }

      .btn-contact:hover {
        background: #4f46e5 !important;
      }

      .toast {
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      }

      .animate-on-scroll {
        opacity: 0;
        transform: translateY(20px);
        transition: opacity .6s ease, transform .6s ease;
      }
      .animate-on-scroll.animate-in {
        opacity: 1;
        transform: translateY(0);
      }

      .empty-state svg {
        opacity: .5;
      }
    `;
    document.head.appendChild(style);
  }

  // ── Boot ────────────────────────────────────────────────
  injectStyles();
  init();
});
