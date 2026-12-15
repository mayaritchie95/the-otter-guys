THE OTTER GUYS PLUMBING & HEATING - WEBSITE

VIEW       Open index.html. Every page is its own file, so each service can be found in search.
PUBLISH    Upload everything except the _source folder and this README to the web host.

CHANGE THE PURPLE
  styles.css, near the top: --purple. The darker, lighter and pale shades all follow it.
  #722C85 is proposed, pending Cody's review against the wrap proof.

CHANGE THE WORDING OR BRANDS
  Headings, links, buttons, labels and captions are set in title case automatically by the build.
  Edit _source/content.mjs, then run: node _source/build.mjs
  Brand lists are at the top of that file. The brand lookup answers follow them.

BEFORE LAUNCH
  1. Form: set FORM_ENDPOINT in app.js (Housecall Pro or a form service). Until then the form
     tells visitors it was not sent and gives the phone number and email.
  2. Hours: Monday to Friday, 8 am to 5 pm, copied from the current otterguys.ca. They match
     the Google profile. They appear on contact.html and in the business data in _source/build.mjs.
  3. Team: confirm the names and roles on about.html and add a photo of Chantel.
  4. Blog: sample topics only. Move the existing posts over. The page is hidden from search until then
     (remove noindex:1 from the blog entry in content.mjs).
  5. Redirects from the current site: /services to services.html, /blog to blog.html, and each
     existing post to its new address.
  6. Submit sitemap.xml in Google Search Console after launch.
  7. Privacy policy: the request form collects names, phone numbers, addresses and photos. Add a page.

Font: Manrope, included in assets under its open licence.
