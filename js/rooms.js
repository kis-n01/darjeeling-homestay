/* =========================================================
   THE MISTY NEST — 6 AVAILABLE ROOMS CATALOG & BOOKING LOGIC
   ========================================================= */

const sanctuaryRooms = [
  {
    id: "kanchenjunga-crest-suite",
    wing: "EAST RIDGE APEX",
    name: "Kanchenjunga Crest Suite",
    area: "540 SQ FT",
    maxGuests: 2,
    occupancyLabel: "2 Adults",
    price: "₹14,500",
    description:
      "Our flagship corner sanctuary featuring floor-to-ceiling teak picture windows, a private heated sunrise veranda facing Mount Kanchenjunga, and a hand-hammered copper soaking tub.",
    features: [
      "180° Kanchenjunga Sunrise Deck",
      "King Four-Poster Burma Cedar Bed",
      "Cast-Iron Wood-Burning Hearth",
      "Radiant Heated Oak Flooring",
      "Private First Flush Tea Sommelier Bar",
      "Freestanding Copper Soaking Tub"
    ],
    imageUrl: "https://media.istockphoto.com/id/2262729001/photo/tea-set-on-wooden-table-overlooking-snow-capped-mountain-landscape-through-large-window.jpg?s=612x612&w=0&k=20&c=SsES_L4O62rXJ770WOdKIK6cxilAAxpS6vR5hsGKOA4="
  },
  {
    id: "singalila-cedar-suite",
    wing: "UPPER GARDEN WING",
    name: "Singalila Cedar Suite",
    area: "480 SQ FT",
    maxGuests: 3,
    occupancyLabel: "2 Adults + 1 Child",
    price: "₹12,200",
    description:
      "Wrapped in aromatic Himalayan cedar paneling with an intimate bay-window reading daybed overlooking drifting pine mist and the Singalila ridge line.",
    features: [
      "Private Covered Pine Veranda",
      "Plush King Bed + Window Daybed",
      "Heated Bathroom Floors & Rain Shower",
      "Curated Himalayan Literature Shelf",
      "Artisanal Darjeeling Tea & Pour-Over Kit",
      "Acoustic Double-Glazed Windows"
    ],
    imageUrl: "https://assets.simplotel.com/simplotel/image/upload/x_0,y_104,w_2000,h_1125,r_0,c_crop,q_80,fl_progressive/w_900,f_auto,c_fit/central-heritage-resort-and-spa-(formerly-fortune-itc-resort)-the-mall-road/Classic_Room-20241207_192028"
  },
  {
    id: "lebong-heritage-loft",
    wing: "TIMBER ATTIC LEVEL",
    name: "Lebong Heritage Loft",
    area: "510 SQ FT",
    maxGuests: 2,
    occupancyLabel: "2 Adults",
    price: "₹13,000",
    description:
      "Tucked beneath exposed cathedral cedar rafters with a stargazing skylight above the bed, freestanding soaking bath, and warm woollen hand-knotted rugs.",
    features: [
      "Exposed Cedar Beam Cathedral Ceiling",
      "Stargazing Ridge Skylight Window",
      "Freestanding Sculpted Soaking Tub",
      "Dedicated Writer's Brass Desk",
      "Hydronic Underfloor Heating",
      "Complimentary Evening Mulled Spices"
    ],
    imageUrl: "https://cdn.mos.cms.futurecdn.net/ZyZjz9acvLyoDepPh5hAnh.jpg"
  },
  {
    id: "planters-colonial-chamber",
    wing: "HERITAGE BUNGALOW WING",
    name: "Planter’s Colonial Chamber",
    area: "450 SQ FT",
    maxGuests: 2,
    occupancyLabel: "2 Adults",
    price: "₹11,400",
    description:
      "Inspired by 1920s Darjeeling tea-planter estates, featuring a hand-carved rosewood canopy bed, vintage brass lanterns, and garden terrace access.",
    features: [
      "Hand-Carved Rosewood Canopy Bed",
      "Direct Access to Rose & Fern Lawn",
      "Vintage Brass & Slate Vanity",
      "Electric Mattress Warmers & Duvet",
      "Single-Estate Tea Tasting Tray",
      "High-Speed Fiber Wi-Fi"
    ],
    imageUrl: "https://timbercraft.in/cdn/shop/files/chettinad-royal-teakwood-canopy-bed-handcrafted-south-indian-four-poster-bed-king-queen-size-3157022.png?v=1770556871&width=500"
  },
  {
    id: "misty-pine-family-residence",
    wing: "SOUTH RIDGE PAVILION",
    name: "Misty Pine Family Residence",
    area: "720 SQ FT",
    maxGuests: 4,
    occupancyLabel: "Up to 4 Guests",
    price: "₹17,800",
    description:
      "A two-bay family sanctuary with a stone hearth parlor, master king bedroom, twin alcove suite, and expansive wraparound deck above the cryptomeria forest.",
    features: [
      "Two Separate Sleeping Quarters",
      "Private Stone Fireplace Lounge",
      "Wraparound Forest-View Balcony",
      "Dual En-Suite Heated Bathrooms",
      "Board Games & Vinyl Listening Corner",
      "Dedicated Butler & Transfer Desk"
    ],
    imageUrl: "https://media.vrbo.com/lodging/105000000/104400000/104398200/104398109/fff9424a.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill"
  },
  {
    id: "cloudline-hearth-duplex",
    wing: "WEST RIDGE SANCTUARY",
    name: "Cloudline Hearth Duplex",
    area: "680 SQ FT",
    maxGuests: 4,
    occupancyLabel: "Up to 4 Guests",
    price: "₹16,500",
    description:
      "Split-level timber residence combining a double-height glass-gabled living room with a cozy mezzanine sleeping loft and panoramic valley vistas.",
    features: [
      "Double-Height Valley Glass Gable",
      "Mezzanine Queen Loft + King Suite",
      "Hearthside Leather Lounge Seating",
      "Private Espresso & Estate Tea Bar",
      "Heated Towel Rails & Organic Bath Oils",
      "Complimentary Early Check-In (Subject)"
    ],
    imageUrl: "https://images.trvl-media.com/lodging/88000000/87810000/87800700/87800668/67f9105f.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill"
  }
];

function createRoomSvgFallback(roomName) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
    <defs>
      <linearGradient id="rg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#261f1b"/>
        <stop offset="100%" stop-color="#181412"/>
      </linearGradient>
    </defs>
    <rect width="800" height="500" fill="url(#rg)"/>
    <rect x="40" y="40" width="720" height="420" fill="none" stroke="#c8a97e" stroke-opacity="0.35" stroke-width="1.5"/>
    <text x="50%" y="48%" dominant-baseline="middle" text-anchor="middle" fill="#c8a97e" font-family="Georgia, serif" font-size="28">${roomName}</text>
    <text x="50%" y="56%" dominant-baseline="middle" text-anchor="middle" fill="#b8ada0" font-family="sans-serif" font-size="13" letter-spacing="3">THE MISTY NEST • DARJEELING</text>
  </svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

document.addEventListener("DOMContentLoaded", () => {
  const roomsGrid = document.getElementById("roomsCatalogGrid");
  const filterPills = document.querySelectorAll(".filter-pill");
  const modal = document.getElementById("roomModal");
  const modalBody = document.getElementById("roomModalBody");
  const closeModalBtn = document.getElementById("closeRoomModalBtn");

  function renderRooms(filterValue = "all") {
    const filtered =
      filterValue === "all"
        ? sanctuaryRooms
        : sanctuaryRooms.filter((room) => String(room.maxGuests) === String(filterValue));

    roomsGrid.innerHTML = filtered
      .map(
        (room) => `
        <article class="room-card" data-room-id="${room.id}">
          <div class="room-media">
            <img
              src="${room.imageUrl}"
              alt="${room.name} at The Misty Nest Darjeeling"
              loading="lazy"
              onerror="this.onerror=null;this.src='${createRoomSvgFallback(room.name)}';"
            />
            <div class="room-media-badges">
              <span class="room-wing-tag">${room.wing}</span>
              <span class="room-occupancy-pill">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
                ${room.occupancyLabel}
              </span>
            </div>
          </div>

          <div class="room-body">
            <div>
              <div class="room-title-row">
                <h2 class="room-name">${room.name}</h2>
                <span class="room-area">${room.area}</span>
              </div>
              <p class="room-desc">${room.description}</p>

              <ul class="room-features-list">
                ${room.features.map((feat) => `<li>${feat}</li>`).join("")}
              </ul>
            </div>

            <div class="room-footer">
              <div class="room-price-block">
                <span class="room-price-label">Tariff Per Night</span>
                <span class="room-price-amount">${room.price} <small>+ taxes</small></span>
              </div>
              <button type="button" class="btn-book-room" data-book-room="${room.id}">
                BOOK NOW
              </button>
            </div>
          </div>
        </article>
      `
      )
      .join("");
  }

  renderRooms("all");

  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      filterPills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      renderRooms(pill.dataset.filter);
    });
  });

  function openModal(html) {
    modalBody.innerHTML = html;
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

  roomsGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-book-room]");
    if (!btn) return;
    const room = sanctuaryRooms.find((r) => r.id === btn.dataset.bookRoom);
    if (!room) return;

    const today = new Date().toISOString().split("T")[0];

    openModal(`
      <p class="modal-eyebrow">${room.wing} • ${room.occupancyLabel}</p>
      <h3 id="roomModalTitle" class="modal-heading">Book ${room.name}</h3>
      <p class="modal-text">Nightly Tariff: <strong style="color:#c8a97e;">${room.price}</strong> (+ applicable taxes) • Sends an email alert to <strong style="color:#f5efe6;">${ADMIN_BOOKING_EMAIL}</strong> and logs to your spreadsheet.</p>
      <form id="individualRoomForm" class="booking-form">
        <div class="form-row">
          <div class="form-group">
            <label for="roomCheckIn">Check-In Date</label>
            <input type="date" id="roomCheckIn" min="${today}" required />
          </div>
          <div class="form-group">
            <label for="roomCheckOut">Check-Out Date</label>
            <input type="date" id="roomCheckOut" min="${today}" required />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label for="guestFullName">Guest Name</label>
            <input type="text" id="guestFullName" placeholder="Full Name" required />
          </div>
          <div class="form-group">
            <label for="roomGuests">Occupancy (Max ${room.maxGuests})</label>
            <select id="roomGuests">
              ${Array.from({ length: room.maxGuests }, (_, i) => i + 1)
                .map((n) => `<option value="${n}" ${n === room.maxGuests ? "selected" : ""}>${n} ${n === 1 ? "Guest" : "Guests"}</option>`)
                .join("")}
            </select>
          </div>
        </div>
        <div class="form-group">
          <label for="guestContact">Email or WhatsApp Number</label>
          <input type="text" id="guestContact" placeholder="you@example.com or +91..." required />
        </div>
        <div class="form-group">
          <label for="specialNotes">Arrival &amp; Transfer Notes (Optional)</label>
          <input type="text" id="specialNotes" placeholder="e.g., Bagdogra (IXB) cab pickup, dietary notes" />
        </div>
        <p id="bookingErrorMsg" class="hidden" style="color:#d95d44;font-size:0.78rem;"></p>
        <button type="submit" id="submitRoomBookingBtn" class="btn-submit-booking">CONFIRM ${room.name.toUpperCase()} REQUEST</button>
      </form>
    `);

    const form = document.getElementById("individualRoomForm");
    form?.addEventListener("submit", async (ev) => {
      ev.preventDefault();
      const submitBtn = document.getElementById("submitRoomBookingBtn");
      const errorEl = document.getElementById("bookingErrorMsg");
      const checkIn = document.getElementById("roomCheckIn").value;
      const checkOut = document.getElementById("roomCheckOut").value;
      const guestName = document.getElementById("guestFullName").value.trim();
      const guestsCount = document.getElementById("roomGuests").value;
      const guestContact = document.getElementById("guestContact").value.trim();
      const specialNotes = document.getElementById("specialNotes").value.trim();

      if (checkOut <= checkIn) {
        errorEl.textContent = "Check-out date must be after your check-in date.";
        errorEl.classList.remove("hidden");
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = "SENDING REQUEST...";

      try {
        const result = await window.MistyNestBooking.submitBooking({
          room_id: room.id,
          room_name: room.name,
          nightly_rate: room.price,
          guest_name: guestName,
          guest_contact: guestContact,
          check_in: checkIn,
          check_out: checkOut,
          guests_count: guestsCount,
          special_notes: specialNotes
        });

        const deliveryMessage =
          result.delivered === "webhook"
            ? `Logged to your connected Google Sheet and emailed to <strong>${ADMIN_BOOKING_EMAIL}</strong>.`
            : `Saved to your local booking queue (add your Apps Script URL in <code>js/booking-config.js</code> for live Google Sheets + email alerts).`;

        modalBody.innerHTML = `
          <p class="modal-eyebrow">BOOKING LOGGED • REF ${result.record.booking_id}</p>
          <h3 id="roomModalTitle" class="modal-heading">Thank You, ${guestName}</h3>
          <p class="modal-text">Your request for <strong>${room.name}</strong> (${checkIn} to ${checkOut} • ${room.price}/night) has been recorded. ${deliveryMessage}</p>
          <div style="display:flex;gap:0.75rem;flex-wrap:wrap;">
            <button type="button" class="btn-submit-booking" id="finishRoomBookingBtn" style="flex:1;">CONTINUE BROWSING</button>
            <button type="button" class="btn-outline-gold" id="exportCsvBtn" style="flex:1;">EXPORT CSV SHEET</button>
          </div>
        `;
        document.getElementById("finishRoomBookingBtn")?.addEventListener("click", closeModal);
        document.getElementById("exportCsvBtn")?.addEventListener("click", () => {
          window.MistyNestBooking.downloadBookingsCsv();
        });
      } catch (err) {
        submitBtn.disabled = false;
        submitBtn.textContent = `CONFIRM ${room.name.toUpperCase()} REQUEST`;
        errorEl.textContent = err.message || "Unable to send booking request. Please try again.";
        errorEl.classList.remove("hidden");
      }
    });
  });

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
        <h3 id="roomModalTitle" class="modal-heading">${info.title}</h3>
        <p class="modal-text">${info.body}</p>
      `);
    });
  });
});
