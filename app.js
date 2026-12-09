/* =========================================================
   Mitchells Palace — Site Configuration
   Update your Facebook URL, WhatsApp number, rate, and photos here.
========================================================= */
const SITE_CONFIG = {
  facebookUrl: "https://www.facebook.com",
  // Optional: Add South African WhatsApp number without "+" (e.g. "27721234567")
  // to activate direct WhatsApp quick-chat & viewing requests across all pages.
  whatsappNumber: "",
  monthlyRate: "R3,000.00",
  // Update lease & funding terms here — displays automatically on the Rooms page.
  leaseInfo: {
    deposit: "Confirmed at Viewing",
    depositNote: "Transparent refundable deposit & lease terms shared upfront.",
    utilities: "Confirmed at Viewing",
    utilitiesNote: "Water, electricity (prepaid/included) & Wi-Fi options confirmed on inquiry.",
    funding: "NSFAS & Bursary Accepted",
    fundingNote: "Welcome to NSFAS, bursary & self-funded UMP and TUT students.",
    documents: "SA ID / Student Card",
    documentsNote: "Plus proof of income / bursary letter when applying."
  },
  // Add more photos to assets/images/ and list them below to include them in the lightbox tour.
  galleryPhotos: [
    {
      src: "assets/images/number1.jpeg",
      title: "Mitchells Palace — Courtyard & Swimming Pool",
      description:
        "Two-storey slate-grey residential complex in Matsafeni, Mbombela featuring a paved courtyard, swimming pool, stainless steel railings, electric fencing, and CCTV."
    },
    {
      src: "assets/images/Kitchen.jpeg",
      title: "Private Fitted Kitchen & 4-Plate Stove",
      description:
        "Dedicated unit kitchen complete with light oak upper and lower cupboards, granite countertops, stainless-steel sink, tiled splashback, and built-in 4-plate stove."
    },
    {
      src: "assets/images/Sitting%20Room.jpeg",
      title: "Open-Plan Sitting Room",
      description:
        "Bright, tiled living space with pre-installed TV wall mount bracket and convenient electrical outlet leading into the separate bedroom."
    },
    {
      src: "assets/images/Inside.jpeg",
      title: "Private Bedroom with Built-In Wardrobe",
      description:
        "Separate tiled bedroom featuring tall built-in wooden wardrobes, installed curtain rail, timber skirting, and privacy frosted window."
    },
    {
      src: "assets/images/Shower.jpeg",
      title: "En-Suite Glass-Enclosed Shower",
      description:
        "Floor-to-ceiling tiled bathroom featuring a modern glass sliding shower enclosure, mosaic floor tiles, chrome mixer, and pedestal basin."
    },
    {
      src: "assets/images/Toilet.jpeg",
      title: "Private En-Suite Toilet & Bathroom Finishes",
      description:
        "Clean full-tiled private toilet and wash area complete with chrome towel rail and fitted window blinds."
    }
  ]
};

const HOTSPOT_DETAILS = {
  pool: {
    kicker: "01 • Courtyard Leisure",
    title: "Swimming Pool & Stone Deck",
    body: "Unwind right outside your door. The sunlit courtyard features a crisp swimming pool accented with natural stacked-stone cladding, a waterfall feature wall, and a clean brick-paved pool terrace."
  },
  units: {
    kicker: "02 • 14 Self-Contained Rooms",
    title: "Two-Storey Private Residences",
    body: "Fourteen modern rental units arranged across Ground and Upper floors around the central courtyard. Every unit is 100% self-contained with its own private kitchen, private bathroom, and private toilet."
  },
  railings: {
    kicker: "03 • Modern Architecture",
    title: "Brushed Steel Finishes & Paved Courtyard",
    body: "Clean contemporary slate-grey exterior walls paired with brushed stainless-steel staircase and balcony railings, crisp white fascia trim, and a fully paved low-maintenance courtyard."
  },
  security: {
    kicker: "04 • Peace of Mind",
    title: "Electric Fencing & CCTV Monitoring",
    body: "Built with tenant safety in mind: high perimeter boundary walls topped with electric fencing and mounted CCTV surveillance overseeing the courtyard and walkways."
  }
};

const ROOMS_DATA = [
  { id: 1, name: "Room 1", floor: "ground", floorLabel: "Ground Floor", status: "Available" },
  { id: 2, name: "Room 2", floor: "ground", floorLabel: "Ground Floor", status: "Available" },
  { id: 3, name: "Room 3", floor: "ground", floorLabel: "Ground Floor", status: "Available" },
  { id: 4, name: "Room 4", floor: "ground", floorLabel: "Ground Floor", status: "Available" },
  { id: 5, name: "Room 5", floor: "ground", floorLabel: "Ground Floor", status: "Available" },
  { id: 6, name: "Room 6", floor: "ground", floorLabel: "Ground Floor", status: "Available" },
  { id: 7, name: "Room 7", floor: "ground", floorLabel: "Ground Floor", status: "Available" },
  { id: 8, name: "Room 8", floor: "upper", floorLabel: "Upper Floor", status: "Available" },
  { id: 9, name: "Room 9", floor: "upper", floorLabel: "Upper Floor", status: "Available" },
  { id: 10, name: "Room 10", floor: "upper", floorLabel: "Upper Floor", status: "Available" },
  { id: 11, name: "Room 11", floor: "upper", floorLabel: "Upper Floor", status: "Available" },
  { id: 12, name: "Room 12", floor: "upper", floorLabel: "Upper Floor", status: "Available" },
  { id: 13, name: "Room 13", floor: "upper", floorLabel: "Upper Floor", status: "Available" },
  { id: 14, name: "Room 14", floor: "upper", floorLabel: "Upper Floor", status: "Available" }
];

const SPEC_ICONS = {
  kitchen: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>`,
  bath: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16a1 1 0 0 1 1 1v3a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-3a1 1 0 0 1 1-1z"/><path d="M6 12V5a2 2 0 0 1 2-2h3v2.25"/></svg>`,
  toilet: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
  walk: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`
};

/* Sync Facebook & WhatsApp URLs across all pages */
document.querySelectorAll("[data-fb-link]").forEach((link) => {
  link.href = SITE_CONFIG.facebookUrl;
});

/* Accessible Light / Dark Mode Toggle (persisted across all 5 pages) */
(function initThemeToggle() {
  const savedTheme = localStorage.getItem("mp_theme");
  const initialTheme = savedTheme === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", initialTheme);

  const navWrapper = document.querySelector(".nav-wrapper");
  if (!navWrapper) return;

  const themeBtn = document.createElement("button");
  themeBtn.type = "button";
  themeBtn.className = "theme-toggle";
  themeBtn.id = "themeToggle";

  function renderThemeIcon(theme) {
    const isDark = theme === "dark";
    themeBtn.setAttribute("aria-label", isDark ? "Switch to bright light mode" : "Switch to dark mode");
    themeBtn.setAttribute("title", isDark ? "Switch to Light Mode" : "Switch to Dark Mode");
    themeBtn.innerHTML = isDark
      ? `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`
      : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`;
  }

  renderThemeIcon(initialTheme);

  themeBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("mp_theme", next);
    renderThemeIcon(next);
  });

  const menuToggleEl = document.getElementById("menuToggle");
  if (menuToggleEl) {
    const controlsWrap = document.createElement("div");
    controlsWrap.className = "nav-controls";
    navWrapper.insertBefore(controlsWrap, menuToggleEl);
    controlsWrap.appendChild(themeBtn);
    controlsWrap.appendChild(menuToggleEl);
  } else {
    navWrapper.appendChild(themeBtn);
  }
})();

const defaultWaMessage = `Hello Mitchells Palace, I would like to inquire about a room (${SITE_CONFIG.monthlyRate}/month) in Matsafeni, Mbombela.`;
document.querySelectorAll("[data-wa-link]").forEach((link) => {
  if (SITE_CONFIG.whatsappNumber) {
    link.href = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(defaultWaMessage)}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  } else {
    link.href = "contact.html";
  }
});

/* Floating WhatsApp / Quick-Chat Widget across all pages */
(function initFloatingWhatsApp() {
  const waBtn = document.createElement("a");
  waBtn.className = "floating-wa";
  const defaultMsg = `Hello Mitchells Palace, I would like to inquire about renting a room (${SITE_CONFIG.monthlyRate}/month) in Matsafeni.`;

  if (SITE_CONFIG.whatsappNumber) {
    waBtn.href = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(defaultMsg)}`;
    waBtn.target = "_blank";
    waBtn.rel = "noopener noreferrer";
    waBtn.setAttribute("aria-label", "Chat with Mitchells Palace on WhatsApp");
  } else {
    waBtn.href = "contact.html";
    waBtn.setAttribute("aria-label", "Book a viewing or inquire on WhatsApp");
  }

  waBtn.innerHTML = `
    <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.88 11.88 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.84 9.84 0 0 1-1.52-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.82 9.82 0 0 1 2.9 7c0 5.45-4.44 9.87-9.9 9.87Zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.06 2.88 1.21 3.08.15.2 2.09 3.19 5.06 4.48.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z"/>
    </svg>
    <span>${SITE_CONFIG.whatsappNumber ? "WhatsApp Us" : "Quick Inquiry"}</span>
  `;

  document.body.appendChild(waBtn);
})();

/* Top Scroll Progress Laser Line */
const scrollProgressBar = document.createElement("div");
scrollProgressBar.className = "scroll-progress";
scrollProgressBar.setAttribute("aria-hidden", "true");
document.body.prepend(scrollProgressBar);

function updateScrollProgress() {
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
  scrollProgressBar.style.width = `${pct}%`;
}

window.addEventListener("scroll", updateScrollProgress, { passive: true });
updateScrollProgress();

/* Kinetic Scroll-Reveal & Staggered Cascade */
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function attachRevealObserver(targets) {
  if (!targets.length) return;
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );

  targets.forEach((el, index) => {
    el.classList.add("reveal");
    el.style.transitionDelay = `${Math.min((index % 4) * 70, 210)}ms`;
    observer.observe(el);
  });
}

/* Subtle 3D Tilt on Desktop Cards */
const supportsFinePointer = window.matchMedia("(pointer: fine)").matches;

function attachTiltEffect(elements, maxTilt = 5) {
  if (prefersReducedMotion || !supportsFinePointer) return;
  elements.forEach((el) => {
    if (el.dataset.tiltReady) return;
    el.dataset.tiltReady = "true";

    el.addEventListener("mousemove", (event) => {
      const rect = el.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      el.style.transform = `perspective(900px) rotateX(${(-y * maxTilt).toFixed(2)}deg) rotateY(${(x * maxTilt).toFixed(2)}deg) translateY(-4px)`;
    });

    el.addEventListener("mouseleave", () => {
      el.style.transform = "";
    });
  });
}

const initialReveals = Array.from(
  document.querySelectorAll(
    ".highlights-ribbon, .about-split, .dark-feature-card, .tier-card, .spotlight-layout, .preview-card, .bento-card, .feature-card, .faq-item, .cta-band, .orange-cta-band, .location-banner, .video-showcase, .inquiry-info, .inquiry-form, .step-card, .lease-tile, .map-card, .rule-card, .rules-compliance-box, .stat-box"
  )
);
attachRevealObserver(initialReveals);
attachTiltEffect(document.querySelectorAll(".hero-photo-frame, .preview-card"), 4.5);

/* Header Scroll Elevation */
const siteHeader = document.getElementById("siteHeader");
if (siteHeader) {
  window.addEventListener(
    "scroll",
    () => {
      siteHeader.classList.toggle("scrolled", window.scrollY > 12);
    },
    { passive: true }
  );
}

/* Mobile Navigation */
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

function closeNavMenu() {
  if (!navMenu || !menuToggle) return;
  navMenu.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeNavMenu);
  });
}

/* Interactive Property Spotlight (Home Page) */
const spotlightDetail = document.getElementById("spotlightDetail");
const hotspotButtons = document.querySelectorAll(".hotspot");
const spotlightTabs = document.querySelectorAll(".spotlight-tab");

function selectHotspot(key) {
  const detail = HOTSPOT_DETAILS[key];
  if (!detail || !spotlightDetail) return;

  hotspotButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.hotspot === key);
  });

  spotlightTabs.forEach((tab) => {
    const isActive = tab.dataset.hotspot === key;
    tab.classList.toggle("active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
  });

  spotlightDetail.innerHTML = `
    <span class="spotlight-kicker">${detail.kicker}</span>
    <h3>${detail.title}</h3>
    <p>${detail.body}</p>
  `;
}

if (spotlightDetail) {
  hotspotButtons.forEach((btn) => {
    btn.addEventListener("click", () => selectHotspot(btn.dataset.hotspot));
  });

  spotlightTabs.forEach((tab) => {
    tab.addEventListener("click", () => selectHotspot(tab.dataset.hotspot));
  });

  selectHotspot("pool");
}

/* Fullscreen Photo Lightbox (Home & Gallery Pages) */
const photoLightbox = document.getElementById("photoLightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCounter = document.getElementById("lightboxCounter");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxDesc = document.getElementById("lightboxDesc");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");
const heroZoomBtn = document.getElementById("heroZoomBtn");
const spotlightZoomBtn = document.getElementById("spotlightZoomBtn");
const openGalleryBtn = document.getElementById("openGalleryBtn");
const photoCards = document.querySelectorAll("[data-open-photo]");

let currentPhotoIndex = 0;

function updateLightboxContent(index) {
  if (!photoLightbox || !lightboxImg) return;
  const photos = SITE_CONFIG.galleryPhotos;
  currentPhotoIndex = (index + photos.length) % photos.length;
  const active = photos[currentPhotoIndex];

  lightboxImg.src = active.src;
  lightboxImg.alt = active.title;
  if (lightboxCounter) {
    lightboxCounter.textContent = `${currentPhotoIndex + 1} / ${photos.length}`;
  }
  if (lightboxTitle) lightboxTitle.textContent = active.title;
  if (lightboxDesc) lightboxDesc.textContent = active.description;

  const showNav = photos.length > 1;
  if (lightboxPrev) lightboxPrev.hidden = !showNav;
  if (lightboxNext) lightboxNext.hidden = !showNav;
}

function openLightbox(index = 0) {
  if (!photoLightbox) return;
  updateLightboxContent(index);
  photoLightbox.hidden = false;
  document.body.classList.add("lightbox-open");
  if (lightboxClose) lightboxClose.focus();
}

function closeLightbox() {
  if (!photoLightbox) return;
  photoLightbox.hidden = true;
  document.body.classList.remove("lightbox-open");
}

if (heroZoomBtn) heroZoomBtn.addEventListener("click", () => openLightbox(0));
if (spotlightZoomBtn) spotlightZoomBtn.addEventListener("click", () => openLightbox(0));
if (openGalleryBtn) openGalleryBtn.addEventListener("click", () => openLightbox(0));

photoCards.forEach((card) => {
  card.addEventListener("click", () => {
    const idx = Number(card.dataset.openPhoto);
    openLightbox(Number.isNaN(idx) ? 0 : idx);
  });
});

if (photoLightbox) {
  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxPrev) {
    lightboxPrev.addEventListener("click", () => updateLightboxContent(currentPhotoIndex - 1));
  }
  if (lightboxNext) {
    lightboxNext.addEventListener("click", () => updateLightboxContent(currentPhotoIndex + 1));
  }

  photoLightbox.querySelectorAll("[data-close-lightbox]").forEach((el) => {
    el.addEventListener("click", closeLightbox);
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (photoLightbox && !photoLightbox.hidden) closeLightbox();
    if (compareModal && !compareModal.hidden) closeCompareModal();
    if (navMenu && navMenu.classList.contains("open")) closeNavMenu();
  }
  if (photoLightbox && !photoLightbox.hidden && SITE_CONFIG.galleryPhotos.length > 1) {
    if (event.key === "ArrowLeft") updateLightboxContent(currentPhotoIndex - 1);
    if (event.key === "ArrowRight") updateLightboxContent(currentPhotoIndex + 1);
  }
});

/* Update Available Count Pill wherever present */
const availableCount = document.getElementById("availableCount");
const availableUnits = ROOMS_DATA.filter((r) => r.status === "Available").length;
if (availableCount) {
  availableCount.textContent = `${availableUnits} Units Available`;
}

/* Render 14 Rental Rooms + Favorites & Side-by-Side Comparison (Rooms Page) */
const roomsGrid = document.getElementById("roomsGrid");
const roomsSummary = document.getElementById("roomsSummary");
const filterButtons = document.querySelectorAll(".filter-btn");
const favFilterBtn = document.querySelector('[data-filter="favorites"]');
const compareTray = document.getElementById("compareTray");
const compareCountText = document.getElementById("compareCountText");
const openCompareBtn = document.getElementById("openCompareBtn");
const clearCompareBtn = document.getElementById("clearCompareBtn");
const compareModal = document.getElementById("compareModal");
const compareModalBody = document.getElementById("compareModalBody");
const closeCompareBtn = document.getElementById("closeCompareBtn");

let activeRoomFilter = "all";
let favoriteRoomIds = [];
let compareRoomIds = [];

try {
  const storedFavs = JSON.parse(localStorage.getItem("mp_favorites") || "[]");
  if (Array.isArray(storedFavs)) favoriteRoomIds = storedFavs;
} catch {
  favoriteRoomIds = [];
}

function saveFavorites() {
  try {
    localStorage.setItem("mp_favorites", JSON.stringify(favoriteRoomIds));
  } catch {
    /* ignore storage errors */
  }
  if (favFilterBtn) {
    favFilterBtn.textContent = `Saved (${favoriteRoomIds.length})`;
  }
}

function updateCompareTray() {
  if (!compareTray || !compareCountText) return;
  if (compareRoomIds.length === 0) {
    compareTray.hidden = true;
    return;
  }
  compareTray.hidden = false;
  const names = compareRoomIds
    .map((id) => ROOMS_DATA.find((r) => r.id === id)?.name)
    .filter(Boolean)
    .join(", ");
  compareCountText.innerHTML = `Comparing ${compareRoomIds.length} of 3 rooms <span>${names}</span>`;
  if (openCompareBtn) {
    openCompareBtn.disabled = compareRoomIds.length < 2;
  }
}

function openCompareModal() {
  if (!compareModal || !compareModalBody || compareRoomIds.length < 2) return;
  const selected = compareRoomIds
    .map((id) => ROOMS_DATA.find((r) => r.id === id))
    .filter(Boolean);

  compareModalBody.innerHTML = `
    <div class="compare-table-wrap">
      <table class="compare-table">
        <thead>
          <tr>
            <th>Feature</th>
            ${selected.map((r) => `<th>${r.name}</th>`).join("")}
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Floor Level</strong></td>
            ${selected.map((r) => `<td>${r.floorLabel}</td>`).join("")}
          </tr>
          <tr>
            <td><strong>Availability</strong></td>
            ${selected.map((r) => `<td>${r.status}</td>`).join("")}
          </tr>
          <tr>
            <td><strong>Monthly Rent</strong></td>
            ${selected.map(() => `<td><strong>${SITE_CONFIG.monthlyRate} / pm</strong></td>`).join("")}
          </tr>
          <tr>
            <td><strong>Kitchen</strong></td>
            ${selected.map(() => `<td>Private Fitted Kitchen &amp; 4-Plate Stove</td>`).join("")}
          </tr>
          <tr>
            <td><strong>Bathroom &amp; Toilet</strong></td>
            ${selected.map(() => `<td>Private Glass-Shower En-Suite &amp; Toilet</td>`).join("")}
          </tr>
          <tr>
            <td><strong>Bedroom &amp; Storage</strong></td>
            ${selected.map(() => `<td>Separate Bedroom with Built-In Wardrobe</td>`).join("")}
          </tr>
          <tr>
            <td><strong>Funding Accepted</strong></td>
            ${selected.map(() => `<td>NSFAS, Bursary &amp; Self-Funded</td>`).join("")}
          </tr>
          <tr>
            <td><strong>Action</strong></td>
            ${selected
              .map(
                (r) =>
                  `<td><a href="contact.html?room=${encodeURIComponent(
                    r.name
                  )}" class="btn btn-coral" style="padding:8px 14px;font-size:0.82rem;">Apply ${
                    r.name
                  }</a></td>`
              )
              .join("")}
          </tr>
        </tbody>
      </table>
    </div>
  `;

  compareModal.hidden = false;
  document.body.classList.add("lightbox-open");
}

function closeCompareModal() {
  if (!compareModal) return;
  compareModal.hidden = true;
  document.body.classList.remove("lightbox-open");
}

if (openCompareBtn) openCompareBtn.addEventListener("click", openCompareModal);
if (closeCompareBtn) closeCompareBtn.addEventListener("click", closeCompareModal);
if (clearCompareBtn) {
  clearCompareBtn.addEventListener("click", () => {
    compareRoomIds = [];
    updateCompareTray();
    renderRooms(activeRoomFilter);
  });
}
if (compareModal) {
  compareModal.querySelectorAll("[data-close-compare]").forEach((el) => {
    el.addEventListener("click", closeCompareModal);
  });
}

/* Populate configurable lease terms if present */
const leaseGrid = document.getElementById("leaseGrid");
if (leaseGrid && SITE_CONFIG.leaseInfo) {
  const l = SITE_CONFIG.leaseInfo;
  leaseGrid.innerHTML = `
    <div class="lease-tile">
      <span>Monthly Rental</span>
      <strong>${SITE_CONFIG.monthlyRate} / pm</strong>
      <small>Flat rate across all 14 self-contained units.</small>
    </div>
    <div class="lease-tile">
      <span>Deposit</span>
      <strong>${l.deposit}</strong>
      <small>${l.depositNote}</small>
    </div>
    <div class="lease-tile">
      <span>Utilities &amp; Wi-Fi</span>
      <strong>${l.utilities}</strong>
      <small>${l.utilitiesNote}</small>
    </div>
    <div class="lease-tile">
      <span>Funding &amp; NSFAS</span>
      <strong>${l.funding}</strong>
      <small>${l.fundingNote}</small>
    </div>
  `;
  attachRevealObserver(Array.from(leaseGrid.querySelectorAll(".lease-tile")));
}

function renderRooms(filter = "all") {
  if (!roomsGrid) return;
  activeRoomFilter = filter;

  const filtered = ROOMS_DATA.filter((room) => {
    if (filter === "all") return true;
    if (filter === "available") return room.status === "Available" || room.status === "Almost Full";
    if (filter === "favorites") return favoriteRoomIds.includes(room.id);
    return room.floor === filter;
  });

  if (roomsSummary) {
    roomsSummary.innerHTML = `Showing <strong>${filtered.length}</strong> of ${ROOMS_DATA.length} rooms • <strong>${availableUnits}</strong> open now at <strong>${SITE_CONFIG.monthlyRate}/month</strong> • NSFAS &amp; Bursary Accepted`;
  }

  if (filtered.length === 0) {
    roomsGrid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 36px 20px; background: var(--bg-white); border: 1.5px dashed var(--border); border-radius: var(--radius);">
        <strong style="display:block;font-size:1.05rem;margin-bottom:6px;color:var(--ink);">No saved rooms yet</strong>
        <p style="margin:0;color:var(--muted);font-size:0.92rem;">Tap the heart icon on any room card to save your favorite units for quick comparison.</p>
      </div>
    `;
    return;
  }

  roomsGrid.innerHTML = filtered
    .map((room) => {
      const statusLower = room.status.toLowerCase();
      const isBooked = statusLower === "booked" || statusLower === "occupied";
      const isAlmostFull = statusLower === "almost full";
      const badgeClass = isBooked ? "occupied" : isAlmostFull ? "almost-full" : "";
      const isFav = favoriteRoomIds.includes(room.id);
      const isCompared = compareRoomIds.includes(room.id);

      return `
      <article class="room-card ${isBooked ? "is-occupied" : ""}">
        <div>
          <div class="room-top">
            <span class="room-number">${room.name}</span>
            <div class="room-card-actions">
              <span class="room-status ${badgeClass}">${room.status}</span>
              <button
                type="button"
                class="room-fav-btn ${isFav ? "is-fav" : ""}"
                data-fav-id="${room.id}"
                aria-label="${isFav ? "Remove" : "Save"} ${room.name} ${isFav ? "from" : "to"} favorites"
                aria-pressed="${String(isFav)}"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="${isFav ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
                </svg>
              </button>
            </div>
          </div>
          <p class="room-wing">${room.floorLabel} • Self-Contained Unit</p>
          <ul class="room-specs">
            <li>${SPEC_ICONS.kitchen}<span>Fitted Kitchen &amp; 4-Plate Stove</span></li>
            <li>${SPEC_ICONS.bath}<span>Glass-Shower En-Suite</span></li>
            <li>${SPEC_ICONS.toilet}<span>Private Toilet &amp; Built-In Wardrobe</span></li>
            <li>${SPEC_ICONS.walk}<span>Walk to CBD • UMP &amp; TUT Routes</span></li>
          </ul>
        </div>
        <div class="room-footer">
          <div class="room-price">${SITE_CONFIG.monthlyRate} <span>/ month</span></div>
          ${
            !isBooked
              ? `<a href="contact.html?room=${encodeURIComponent(
                  room.name
                )}" class="room-select-btn" style="display:block;text-align:center;text-decoration:none;">Apply / Book ${
                  room.name
                }</a>`
              : `<span class="room-select-btn is-disabled" aria-disabled="true" style="display:block;text-align:center;">Booked</span>`
          }
          <label class="room-compare-toggle ${isCompared ? "is-checked" : ""}">
            <input type="checkbox" data-compare-id="${room.id}" ${isCompared ? "checked" : ""} />
            Compare side-by-side
          </label>
        </div>
      </article>
    `;
    })
    .join("");

  roomsGrid.querySelectorAll("[data-fav-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.favId);
      if (favoriteRoomIds.includes(id)) {
        favoriteRoomIds = favoriteRoomIds.filter((item) => item !== id);
      } else {
        favoriteRoomIds.push(id);
      }
      saveFavorites();
      renderRooms(activeRoomFilter);
    });
  });

  roomsGrid.querySelectorAll("[data-compare-id]").forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      const id = Number(checkbox.dataset.compareId);
      if (checkbox.checked) {
        if (compareRoomIds.length >= 3) {
          checkbox.checked = false;
          return;
        }
        if (!compareRoomIds.includes(id)) compareRoomIds.push(id);
      } else {
        compareRoomIds = compareRoomIds.filter((item) => item !== id);
      }
      updateCompareTray();
      checkbox.closest(".room-compare-toggle")?.classList.toggle("is-checked", checkbox.checked);
    });
  });

  const renderedCards = Array.from(roomsGrid.querySelectorAll(".room-card"));
  attachRevealObserver(renderedCards);
  attachTiltEffect(renderedCards, 4);
}

saveFavorites();
updateCompareTray();

if (roomsGrid) {
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderRooms(btn.dataset.filter);
    });
  });

  renderRooms("all");
}

/* Booking Form Handler (Contact Page) */
const bookingForm = document.getElementById("bookingForm");
const roomSelect = document.getElementById("roomSelect");
const moveDateInput = document.getElementById("moveDate");
const formFeedback = document.getElementById("formFeedback");

if (moveDateInput) {
  const today = new Date().toISOString().split("T")[0];
  moveDateInput.min = today;
}

/* Auto-select room if passed via ?room=Room%20X from rooms.html */
if (roomSelect) {
  const params = new URLSearchParams(window.location.search);
  const requestedRoom = params.get("room");
  if (requestedRoom) {
    const match = Array.from(roomSelect.options).find((opt) => opt.value === requestedRoom);
    if (match) {
      roomSelect.value = requestedRoom;
      roomSelect.classList.add("just-selected");
      setTimeout(() => roomSelect.classList.remove("just-selected"), 2200);
    }
  }
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

if (bookingForm && roomSelect && moveDateInput && formFeedback) {
  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("tenantName").value.trim();
    const phone = document.getElementById("tenantPhone").value.trim();
    const institutionEl = document.getElementById("tenantInstitution");
    const fundingEl = document.getElementById("fundingType");
    const institution = institutionEl ? institutionEl.value.trim() : "";
    const funding = fundingEl ? fundingEl.value : "";
    const room = roomSelect.value;
    const date = moveDateInput.value;
    const note = document.getElementById("tenantNote").value.trim();

    if (!name || !phone || !date) {
      formFeedback.hidden = false;
      formFeedback.classList.add("is-error");
      formFeedback.innerHTML =
        "Please complete your <strong>Full Name</strong>, <strong>Cellphone / WhatsApp Number</strong>, and <strong>Preferred Move-In / Viewing Date</strong>.";
      return;
    }

    const inquiryMessage = [
      `Hello Mitchells Palace, I would like to book a viewing / apply for a room.`,
      `Name: ${name}`,
      `WhatsApp / Phone: ${phone}`,
      institution ? `Institution / Course / Work: ${institution}` : null,
      funding ? `Funding: ${funding}` : null,
      `Preferred Unit: ${room} (${SITE_CONFIG.monthlyRate}/month)`,
      `Preferred Date: ${date}`,
      note ? `Notes: ${note}` : null
    ]
      .filter(Boolean)
      .join("\n");

    const whatsappBtnHtml = SITE_CONFIG.whatsappNumber
      ? `<a href="https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
          inquiryMessage
        )}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp">Chat on WhatsApp</a>`
      : "";

    formFeedback.hidden = false;
    formFeedback.classList.remove("is-error");
    formFeedback.innerHTML = `
      <p class="feedback-summary">
        Awesome, <strong>${escapeHtml(name)}</strong>! Your application &amp; viewing request for <strong>${escapeHtml(
          room
        )}</strong> (${SITE_CONFIG.monthlyRate}/month) on <strong>${escapeHtml(
          date
        )}</strong> is ready to send.
      </p>
      <div class="feedback-actions">
        ${whatsappBtnHtml}
        <button type="button" class="btn btn-outline" id="copyInquiryBtn">Copy Request</button>
        <a href="${SITE_CONFIG.facebookUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-facebook">Open Facebook</a>
      </div>
    `;

    const copyBtn = document.getElementById("copyInquiryBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(inquiryMessage);
          copyBtn.textContent = "Copied!";
          setTimeout(() => {
            copyBtn.textContent = "Copy Message";
          }, 2000);
        } catch {
          copyBtn.textContent = "Select & Copy Ready";
        }
      });
    }

    bookingForm.reset();
  });
}
