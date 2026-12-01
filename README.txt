MINAXI CAKE HOUSE — STATIC HTML/CSS/JAVASCRIPT WEBSITE

HOW TO OPEN
1. Extract this ZIP folder.
2. Double-click index.html. It opens in your browser. No Node.js or npm is needed.
3. All pages are linked through the navigation and footer.

IMPORTANT BEFORE PUBLISHING
1. Open js/site.js in Notepad or VS Code.
2. Replace YOUR_NUMBER_HERE with your WhatsApp number including country code, digits only (example: 919876543210).
3. Replace SITE_ADDRESS with the full shop address and pincode.
4. Replace the sample Unsplash images with your own cake photos when ready.
5. In contact.html, update the Google Maps iframe URL to your exact shop location.

PAGES
Home, About Us, Our Cakes (with category filters), Gallery, Blog, Custom Orders (WhatsApp enquiry form), Contact, FAQs.

NOTES
- The website uses Google Fonts and Unsplash image URLs, so an internet connection is needed for those assets.
- Order and contact forms open a pre-filled WhatsApp message for the customer to review and send.
- This is a static website. It can be hosted on Vercel, Netlify, or GitHub Pages without Node.js.

CUSTOMER REVIEWS (SUPABASE)
1. Create a Supabase project and open its SQL Editor.
2. Run the SQL in reviews.sql to create the reviews table and public-access policies.
3. In site.js, set REVIEWS_SUPABASE_URL and REVIEWS_SUPABASE_ANON_KEY to the project's Project URL and anon/public or publishable key.
   The public key is expected to be visible in a static website. Never use a secret or service_role key here.
4. Publish the site. Visitors can submit a 1–5 star rating and written review from the section below the homepage gallery.
5. New reviews are published immediately and appear in the homepage review slider. The SQL policies allow visitors to
   read and submit reviews but do not let them edit or delete existing reviews.
