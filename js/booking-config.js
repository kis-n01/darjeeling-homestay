/* =========================================================
   THE MISTY NEST — GOOGLE SHEETS + ADMIN EMAIL WEBHOOK CONFIG
   =========================================================
   1. Open your Google Sheet -> Extensions -> Apps Script
   2. Paste the script from google-apps-script.gs
   3. Deploy -> New deployment -> Web app (Execute as: Me,
      Who has access: Anyone) and paste the Web App URL below.
   ========================================================= */

const BOOKING_WEBHOOK_URL = "YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL";
const ADMIN_BOOKING_EMAIL = "stay@themistynest.in";
const LOCAL_BOOKINGS_CACHE = "misty_nest_sheet_queue_v1";

function buildCsvContent(rows) {
  const headers = [
    "Booking ID",
    "Submitted At",
    "Suite Name",
    "Nightly Tariff",
    "Guest Name",
    "Guest Contact",
    "Check-In",
    "Check-Out",
    "Guests",
    "Notes"
  ];
  const escapeCsv = (val) => `"${String(val ?? "").replace(/"/g, '""')}"`;
  const lines = [
    headers.map(escapeCsv).join(","),
    ...rows.map((r) =>
      [
        r.booking_id,
        r.submitted_at,
        r.room_name,
        r.nightly_rate,
        r.guest_name,
        r.guest_contact,
        r.check_in,
        r.check_out,
        r.guests_count,
        r.special_notes
      ]
        .map(escapeCsv)
        .join(",")
    )
  ];
  return lines.join("\n");
}

window.MistyNestBooking = {
  isWebhookConfigured:
    BOOKING_WEBHOOK_URL.startsWith("https://script.google.com/macros/s/"),

  async submitBooking(payload) {
    const record = {
      booking_id: "MN-" + Date.now().toString().slice(-6),
      submitted_at: new Date().toISOString(),
      admin_email: ADMIN_BOOKING_EMAIL,
      ...payload
    };

    // Always keep a local copy for instant CSV spreadsheet download if desired
    const queue = JSON.parse(localStorage.getItem(LOCAL_BOOKINGS_CACHE) || "[]");
    queue.unshift(record);
    localStorage.setItem(LOCAL_BOOKINGS_CACHE, JSON.stringify(queue));

    if (this.isWebhookConfigured) {
      await fetch(BOOKING_WEBHOOK_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record)
      });
      return { delivered: "webhook", record };
    }

    return { delivered: "local-csv-ready", record };
  },

  downloadBookingsCsv() {
    const queue = JSON.parse(localStorage.getItem(LOCAL_BOOKINGS_CACHE) || "[]");
    const csv = buildCsvContent(queue);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "the-misty-nest-bookings.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }
};
