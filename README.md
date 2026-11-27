# Varsha Yatheendra — Baby Shower Invitation Website

A responsive, elegant static invitation website ready to preview locally and deploy on Vercel.

## Images
Only the three supplied photographs are used:
- `public/couple-photo.webp` — Varsha and Yatheendra portrait
- `public/varsha-maternity.webp` — Varsha maternity portrait
- `public/rashi-venue.webp` — Rashi Venue entrance
- `public/venue-qr.png` — QR code for the supplied Google Maps location

## Features
- Baby Shower invitation for Varsha Yatheendra
- Gentle floating-petal animation and scroll reveals
- Responsive layout for mobile and desktop
- Click-to-zoom for the three photographs
- Countdown to 10 January 2027, 10:00 AM (Asia/Kolkata)
- Add to Google Calendar link
- Downloadable `.ics` calendar file
- Venue photograph, address, Google Maps link and QR code
- Save-the-date calendar file and native share action
- No RSVP form or guest data collection
- Reduced-motion accessibility support

## Calendar note
The calendar entries run from 10:00 AM to 2:00 PM (Asia/Kolkata). Lunch is at 1:00 PM.

## Event details
- Event: Baby Shower
- Names: Varsha Yatheendra
- Date: Sunday, 10 January 2027
- Time: 10:00 AM onwards; lunch at 1:00 PM (calendar block: 10:00 AM–2:00 PM)
- Venue: Rashi Venue, ITI Employees Layout, Annapurneshwari Nagar, Bengaluru, Karnataka 560091
- Maps: https://maps.app.goo.gl/WkD1gAFfT6GfDmdF9

## Preview locally
From this folder run:
```bash
python -m http.server 5500
```
Then open `http://localhost:5500`.

## Deploy to Vercel
1. Upload the contents of this folder to the root of a GitHub repository.
2. Import the repository into Vercel.
3. Select framework preset **Other**.
4. Leave build command blank and deploy the static site.
