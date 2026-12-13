/* =========================================================
   THE MISTY NEST — INTERACTIVE DATA & UI CONTROLLERS
   ========================================================= */

const darjeelingJourneys = [
  {
    title: "TIGER HILL SUNRISE",
    category: "PANORAMA PEAK",
    distance: "30 MIN DRIVE",
    shortDesc: "First golden rays striking Mount Kanchenjunga and Everest from 8,482 ft.",
    fullDesc:
      "Depart The Misty Nest at 4:15 AM with packed single-estate thermos tea and warm wool shawls. Witness alpenglow sweep across the 28,169-ft Kanchenjunga massif and distant Makalu before returning for a hot hearthside breakfast.",
    bestTime: "04:30 AM – 06:15 AM (October to May)",
    imageUrl: "https://media.app.ashmitatrek.com/uploads/fullbanner/-iger-un-1.webp"
  },
  {
    title: "BATASIA LOOP & MEMORIAL",
    category: "HERITAGE RAILWAY",
    distance: "15 MIN DRIVE",
    shortDesc: "Iconic spiral track of the UNESCO Darjeeling Himalayan Toy Train.",
    fullDesc:
      "Watch the vintage steam-hauled Darjeeling Himalayan Railway negotiate a dramatic 360-degree spiral loop framed by manicured alpine gardens and a sweeping unobstructed backdrop of snow-clad peaks.",
    bestTime: "08:30 AM – 11:00 AM",
    imageUrl: "https://media.easemytrip.com/media/Blog/India/636933592279983958/636933592279983958wZkYEv.jpg"
  },
  {
    title: "HAPPY VALLEY TEA ESTATE",
    category: "FIRST FLUSH GARDEN",
    distance: "10 MIN DRIVE",
    shortDesc: "1854 organic terraced tea slopes and artisanal orthodox leaf rolling.",
    fullDesc:
      "Walk through emerald 19th-century Camellia sinensis terraces at 6,800 ft with a master tea planter, followed by a private sensory cupping of Muscatel Second Flush and rare White Silver Needle harvests.",
    bestTime: "09:30 AM – 01:00 PM (Tue–Sat)",
    imageUrl: "https://www.kiomoi.com/_next/image?url=https%3A%2F%2Fres.cloudinary.com%2Fkmadmin%2Fimage%2Fupload%2Fc_scale%2Cw_500%2Ff_auto%2Fv1618487578%2Fkiomoi%2FDarjeeling_Happy_Valley_Tea_Estate_1618487577155.jpg&w=3840&q=75"
  },
  {
    title: "JAPANESE PEACE PAGODA",
    category: "JALAPAHAR RIDGE",
    distance: "18 MIN DRIVE",
    shortDesc: "Serene white stupa nestled amid towering Himalayan cryptomeria pines.",
    fullDesc:
      "Perched on the tranquil slopes of Jalapahar, the Nipponzan Myohoji Peace Pagoda offers rhythmic afternoon prayer chants, golden Buddha reliefs, and quiet pine-scented forest trails.",
    bestTime: "03:30 PM – 05:00 PM",
    imageUrl: "https://darjeelingkalimpongtourism.com/wp-content/uploads/2021/05/Darjeeling-feature.jpg"
  },
  {
    title: "HIMALAYAN ZOOLOGICAL PARK",
    category: "CONSERVATION",
    distance: "12 MIN DRIVE",
    shortDesc: "High-altitude conservation sanctuary for the endangered Red Panda & Snow Leopard.",
    fullDesc:
      "Explore Birch Hill’s renowned alpine conservation breeding center, home to red pandas, snow leopards, and Himalayan monals thriving inside natural oak and rhododendron habitats.",
    bestTime: "09:00 AM – 12:00 PM (Closed Thursdays)",
    imageUrl: "https://www.darjeelingzoo.in/web/images/conservation_red_panda.jpg"
  },
  {
    title: "YIGA CHOELING MONASTERY",
    category: "GHOOM HERITAGE",
    distance: "20 MIN DRIVE",
    shortDesc: "1850 Gelugpa monastery housing a 15-foot Maitreya Buddha & ancient manuscripts.",
    fullDesc:
      "Founded in 1850 by Lama Sherab Gyatso, Old Ghoom Monastery preserves rare Kangyur Buddhist texts, centuries-old thangkas, and butter-lamp lit prayer halls overlooking the misty valley.",
    bestTime: "10:00 AM – 04:00 PM",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/7/78/Yiga_Choeling_Monastery%2C_Ghum_02.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original"
  }
];

function createSvgFallback(title) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#1e2733"/>
        <stop offset="100%" stop-color="#181412"/>
      </linearGradient>
    </defs>
    <rect width="800" height="600" fill="url(#g)"/>
    <path d="M0 440 L210 240 L370 360 L540 190 L800 420 L800 600 L0 600 Z" fill="#26201c"/>
    <text x="50%" y="52%" dominant-baseline="middle" text-anchor="middle" fill="#c8a97e" font-family="Georgia, serif" font-size="28">${title}</text>
  </svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

document.addEventListener("DOMContentLoaded", () => {
  /* 1. Render Page 2 Top Darjeeling Journeys 2x3 Grid */
  const journeysGrid = document.getElementById("journeysGrid");
  if (journeysGrid) {
    journeysGrid.innerHTML = darjeelingJourneys
      .map(
        (item, index) => `
        <article class="journey-card" data-journey-index="${index}" tabindex="0" role="button" aria-label="View details for ${item.title}">
          <img src="${item.imageUrl}" alt="${item.title} in Darjeeling" loading="lazy" onerror="this.onerror=null;this.src='${createSvgFallback(item.title)}';" />
          <div class="journey-card-overlay">
            <div class="journey-top-meta">
              <span class="journey-badge">${item.category}</span>
              <span class="journey-distance">${item.distance}</span>
            </div>
            <div class="journey-bottom-info">
              <h3>${item.title}</h3>
              <p>${item.shortDesc}</p>
            </div>
          </div>
        </article>
      `
      )
      .join("");
  }

  /* 2. Page 3 Inline Ridge Photo / Map Toggle */
  const toggleMapBtn = document.getElementById("toggleMapBtn");
  const toggleMapLabel = document.getElementById("toggleMapLabel");
  const ridgePhotoView = document.getElementById("ridgePhotoView");
  const ridgeMapView = document.getElementById("ridgeMapView");

  if (toggleMapBtn && ridgePhotoView && ridgeMapView) {
    toggleMapBtn.addEventListener("click", () => {
      const showingMap = !ridgeMapView.classList.contains("hidden");
      if (showingMap) {
        ridgeMapView.classList.add("hidden");
        ridgePhotoView.classList.remove("hidden");
        toggleMapLabel.textContent = "SHOWED IN MAP";
        toggleMapBtn.setAttribute("aria-pressed", "false");
      } else {
        ridgePhotoView.classList.add("hidden");
        ridgeMapView.classList.remove("hidden");
        toggleMapLabel.textContent = "SHOW RIDGE PHOTO";
        toggleMapBtn.setAttribute("aria-pressed", "true");
      }
    });
  }

  /* 3. Universal Modal Controller (Journeys, Hero Cards, & Policies) */
  const modal = document.getElementById("universalModal");
  const modalBody = document.getElementById("modalBody");
  const closeModalBtn = document.getElementById("closeModalBtn");

  function openModal(htmlContent) {
    modalBody.innerHTML = htmlContent;
    modal.classList.remove("hidden");
  }

  function closeModal() {
    modal.classList.add("hidden");
  }

  closeModalBtn?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.classList.contains("hidden")) closeModal();
  });

  // Journey card click
  journeysGrid?.addEventListener("click", (e) => {
    const card = e.target.closest(".journey-card");
    if (!card) return;
    const item = darjeelingJourneys[Number(card.dataset.journeyIndex)];
    if (!item) return;

    openModal(`
      <p class="modal-eyebrow">${item.category} • ${item.distance}</p>
      <h3 id="modalTitle" class="modal-heading">${item.title}</h3>
      <p class="modal-text">${item.fullDesc}</p>
      <p class="modal-text"><strong>Recommended Window:</strong> ${item.bestTime}</p>
      <a href="rooms.html" class="btn-submit-booking" style="display:block;text-align:center;">EXPLORE SUITES &amp; BOOK STAY</a>
    `);
  });

  // Hero frosted glass card click
  document.querySelectorAll(".glass-card").forEach((card) => {
    card.addEventListener("click", () => {
      openModal(`
        <p class="modal-eyebrow">THE MISTY NEST • SANCTUARY NOTES</p>
        <h3 id="modalTitle" class="modal-heading">${card.dataset.modalTitle}</h3>
        <p class="modal-text">${card.dataset.modalDesc}</p>
        <a href="rooms.html" class="btn-submit-booking" style="display:block;text-align:center;">VIEW ALL 6 ROOMS</a>
      `);
    });
  });

  // Footer Policy & FAQ Modals
  const policies = {
    privacy: {
      eyebrow: "LEGAL & GUEST PRIVACY",
      title: "Privacy Policy",
      body: "The Misty Nest collects guest contact and arrival details solely to coordinate suite reservations, Bagdogra (IXB) transfers, and dietary preferences. We never share or sell guest records to third parties."
    },
    terms: {
      eyebrow: "RESERVATION GUIDELINES",
      title: "Terms & Conditions",
      body: "Check-in begins at 1:00 PM and check-out is at 11:00 AM. Complimentary date modifications are available up to 7 days prior to arrival. Quiet ridge hours are observed after 10:00 PM."
    },
    faq: {
      eyebrow: "PLANNING YOUR ASCENT",
      title: "Frequently Asked Questions",
      body: "Bagdogra Airport (IXB) and NJP Railway Station are 2.5 hours away via scenic Rohini or Kurseong hill roads. Our paved motorable lane allows private cabs directly to our gate."
    }
  };

  document.querySelectorAll("[data-policy]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const info = policies[link.dataset.policy];
      if (!info) return;
      openModal(`
        <p class="modal-eyebrow">${info.eyebrow}</p>
        <h3 id="modalTitle" class="modal-heading">${info.title}</h3>
        <p class="modal-text">${info.body}</p>
      `);
    });
  });

  /* 4. Scroll-Spy for Navbar & Right Chapter Index */
  const sections = ["home", "journeys", "location", "reviews", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  window.addEventListener("scroll", () => {
    const scrollPos = window.scrollY + window.innerHeight * 0.35;
    let currentId = "home";
    for (const sec of sections) {
      if (scrollPos >= sec.offsetTop) {
        currentId = sec.id;
      }
    }

    document.querySelectorAll(".nav-links a").forEach((a) => {
      const href = a.getAttribute("href");
      if (href && href.startsWith("#")) {
        a.classList.toggle("active", href === `#${currentId}`);
      }
    });
    document.querySelectorAll(".chapter-item").forEach((item) => {
      item.classList.toggle("active", item.dataset.target === currentId);
    });
  });
});
