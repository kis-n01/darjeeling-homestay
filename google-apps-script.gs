/**
 * THE MISTY NEST — GOOGLE SHEETS + ADMIN GMAIL WEBHOOK
 * 1. Create a Google Sheet named "The Misty Nest Bookings"
 * 2. Go to Extensions -> Apps Script, paste this code, and Save
 * 3. Click Deploy -> New deployment -> Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 4. Copy the Web App URL into js/booking-config.js
 */

const ADMIN_EMAIL = "stay@themistynest.in";
const SHEET_NAME = "Bookings";

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);

    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      sheet.appendRow([
        "Booking ID",
        "Submitted At",
        "Suite Name",
        "Nightly Tariff",
        "Guest Name",
        "Guest Contact",
        "Check-In",
        "Check-Out",
        "Guests",
        "Arrival / Transfer Notes",
        "Status"
      ]);
      sheet.setFrozenRows(1);
    }

    sheet.appendRow([
      data.booking_id || "",
      data.submitted_at || new Date().toISOString(),
      data.room_name || "",
      data.nightly_rate || "",
      data.guest_name || "",
      data.guest_contact || "",
      data.check_in || "",
      data.check_out || "",
      data.guests_count || "",
      data.special_notes || "",
      "Pending"
    ]);

    const subject = `New Suite Booking Request: ${data.room_name} (${data.booking_id})`;
    const body = [
      "A new reservation request has been logged in your Google Sheet:",
      "",
      `Booking ID: ${data.booking_id}`,
      `Suite: ${data.room_name} (${data.nightly_rate}/night)`,
      `Guest Name: ${data.guest_name}`,
      `Contact: ${data.guest_contact}`,
      `Dates: ${data.check_in} to ${data.check_out}`,
      `Guests: ${data.guests_count}`,
      `Notes: ${data.special_notes || "None"}`,
      "",
      `Spreadsheet URL: ${ss.getUrl()}`
    ].join("\n");

    MailApp.sendEmail({
      to: ADMIN_EMAIL,
      subject: subject,
      body: body
    });

    return ContentService.createTextOutput(
      JSON.stringify({ ok: true, booking_id: data.booking_id })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ ok: false, error: err.message })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
