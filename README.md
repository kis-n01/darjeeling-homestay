# The Misty Nest — Darjeeling Himalayan Sanctuary (Sheets + Admin Email Edition)

Modular static website for **The Misty Nest** in Darjeeling with direct room booking submissions routed to a **Google Sheet** and **Admin Email** (`stay@themistynest.in`), plus a local CSV spreadsheet export option.

## Folder Structure

```text
the-misty-nest/
├── index.html             # 5-section continuous single-sheet landing page
├── rooms.html             # Dedicated 6-room catalog with booking modal
├── google-apps-script.gs  # Paste into Extensions -> Apps Script on your Google Sheet
├── css/
│   ├── styles.css         # Shared design tokens & single-sheet landing page styles
│   └── rooms.css          # Rooms catalog & occupancy filter styles
├── js/
│   ├── booking-config.js  # Google Apps Script webhook URL & CSV spreadsheet exporter
│   ├── main.js            # Landing page journeys, map toggle, & modals
│   └── rooms.js           # 6 rooms catalog & booking submission handler
└── README.md              # Setup guide
```

## Connecting Google Sheets + Admin Email

1. Create a new Google Sheet and open **Extensions → Apps Script**.
2. Paste `google-apps-script.gs`, save, and click **Deploy → New deployment → Web app** (*Execute as: Me*, *Who has access: Anyone*).
3. Copy the generated Web App URL into `BOOKING_WEBHOOK_URL` inside `js/booking-config.js`.
