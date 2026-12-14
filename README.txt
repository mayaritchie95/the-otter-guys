THE OTTER GUYS PLUMBING & HEATING — WEBSITE
============================================

HOW TO VIEW
-----------
Unzip this folder and double-click index.html to open it in any browser.
All pages work from that one file (navigation uses the # links at the top).

HOW TO PUBLISH
--------------
Upload the CONTENTS of this folder (index.html, styles.css, content.js,
app.js and the /assets folder) to any web host, or drag the whole folder
into Netlify / Vercel. index.html is the home page.

WHAT'S IN HERE
--------------
index.html    Page shell, header/footer, LocalBusiness schema, mobile call bar
styles.css    All styling (purple palette, layered-shapes band, layouts)
content.js    Every page's content and copy
app.js        Page navigation, FAQ accordions, form handler
assets/       Logo and mascot images (WebP)

PAGES: Home, Services overview, Water Heaters, Boilers & In-Floor Heating,
Water Treatment, General Plumbing, Garage Unit Heaters, Furnace Maintenance,
About / Meet the Team, Service Areas, Blog, Request Service.

ALREADY LIVE / REAL
-------------------
- Google rating: real 5.0 from 48 reviews, in the hero, reviews section,
  trust strip and schema (aggregateRating). Stars + "read all reviews"
  button link to your Google reviews page.
- Review quotes: real reviews from Dennis Bowness, Jackie Breukel,
  N. Malone and Jean Wilkening (lightly trimmed for length).
- Founder story: reflects Cody's Red Deer apprenticeship and experience.
- Headings, buttons, links and labels are set in title case.
- The otter mascot appears throughout as a full-colour foreground figure,
  always facing the text and never covering it: a different pose on each
  page's hero, a footer mark, a figure in the feature band, and a touch
  beside the contact details. Decorative dot-grids, rings and soft shapes
  add background texture. Swap poses in content.js (assets/otter_*.webp).

BEFORE LAUNCH — needs real info / wiring (see inline notes in the code)
----------------------------------------------------------------------
1. Request Service form: connect to Housecall Pro for scheduling, with
   info@otterguys.ca as the notification / fallback. Mobile-test delivery.
   (DEV NOTE comment is in content.js on the Contact page.)
2. Guarantee: the "What You Can Count On" section can carry a specific
   written guarantee (satisfaction / workmanship) once wording is set.
3. Team: About page has placeholder profiles + "photo to come" for everyone
   except Cody — add real names, photos and personal interests.
4. Service-page case studies are labelled "A typical job" (illustrative,
   not specific customers). Swap in real job stories/photos when ready.
5. Blog: placeholder posts — migrate existing blog content, keep/redirect
   useful URLs.
6. Schema: LocalBusiness block in index.html <head> — add business hours.
   FAQ pages already include FAQPage schema.
7. Emergency/after-hours service and any financing options aren't mentioned
   yet (no info provided) — easy to add if offered.
8. Fonts: "Figtree" loads from Google Fonts (needs internet); falls back
   cleanly to system fonts offline.

NOTE: An alternative "editorial / calm" homepage layout was also mocked up
for comparison (quieter, serif headlines, fewer icons). It is not in this
package yet — say the word to roll that style across the whole site.

Copy throughout is a first draft for Cody's review before publication.
