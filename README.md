# Somesh Services website

Eight static pages rebuilt from the structure of https://www.ramsaudiovisuals.com/index.html, with original Somesh Services styling and rewritten content.

## Open
Open index.html directly, or run `python -m http.server 8081` in this folder and visit http://localhost:8081.

## Edit
- Page content and shared header/footer: build_site.py; run `python build_site.py` after editing.
- Styling: style.css
- Filters, mobile navigation and enquiry preparation: script.js
- Images: images/

The original three files are preserved in backup-original/.

## Enquiries
Existing project contact details are retained: +91 98411 76652 and someshservices2020@gmail.com. The form validates required fields and prepares WhatsApp/email links. Visitors review and send the message in their chosen application. There is no booking database, payment flow or automated message sending.

## Content decisions
Only the equipment categories from the existing Somesh Services project are advertised. Rams-specific prices, ratings, reviews, founder details, delivery promises and five-city coverage have not been assigned to Somesh Services. Confirm real inventory, pricing, delivery areas and contact details before public launch.

Category illustrations in images/category-*.webp were downloaded from the supplied reference site. Other equipment images were already in this workspace. Use your approved imagery for public publication.

## Deployment
Upload the contents of somesh-services-website.zip to your static host. Once you choose your domain, put its full HTTPS origin in site-url.txt and run `python build_site.py --package`. This adds canonical URLs, a sitemap and its address in robots.txt to the deployment ZIP. To test cookie preferences locally, use the HTTP preview described above.

## Verified
JavaScript syntax, all internal page/image references, desktop and mobile rendering, mobile menu, category deep links, search empty state, and quote-message generation. No enquiry was sent during testing.
