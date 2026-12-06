AKAORA APP STORE — Single-page application (SPA)

Open index.html locally or host the contents of this folder. Keep apps.js,
store.js, styles.css and assets together. No server or build step is needed.

ROUTES
#home, #apps: home and catalog sections.
#/platforms: dedicated platform catalog, generated from apps.js links.
#/about: dedicated company and app ecosystem page.
Legacy #platforms and #about links still open the dedicated pages.
#/app/inventory
#/app/barcode-studio
#/app/connect
#/app/screencast
#/app/localshare
#/app/restro
#/app/calculator-billing
The two new pages and each app have dedicated full-page routes. Each app has a full detail page with overview, features, getting started,
platform/download information and related apps. Hash routing keeps all pages
inside one HTML document. Direct links and browser back/forward are supported.

GITHUB PAGES
1. Upload the CONTENTS of this package to your repository's publishing root.
2. Settings > Pages: select the publishing branch/folder (often main / root).
3. Settings > Pages > Custom domain: appstore.akaoratechnologies.in. Save.
   The CNAME file is included for branch-based GitHub Pages publishing.
4. At your DNS provider, create a CNAME record for appstore pointing to your
   GitHub username or organization's github.io hostname (no repository path).
   Remove conflicting records for appstore only. Do not modify other subdomains.
5. Once DNS and the certificate are ready, enable Enforce HTTPS in Pages.
6. Canonical, Open Graph and Twitter image URLs are already set to https://appstore.akaoratechnologies.in/.
   After publishing, check https://appstore.akaoratechnologies.in/assets/social-preview-v2.jpg
   opens directly via HTTPS. Social crawlers see the shared store preview,
   not per-app metadata, because these are hash routes.

APP LINKS AND CONTENT
Edit apps.js for descriptions, features, workflows and links. Each app can have
one or more official access links. Example shape (replace with actual values):
{label:'Open website',url:'https://your-real-site.example/',icon:'globe',platform:'Website',note:'Official site'}
Akaora Inventory's Android APK is now listed using the supplied release URL:
https://archive.org/download/akaora-inventory-owner-v-1.2.5/Akaora-Inventory.apk
The displayed release version (v1.2.5) comes from the URL. The APK itself is
not bundled, and system requirements have not been supplied. The Android
platform catalog now includes both Inventory and Connect.
Akaora Connect's four supplied links and Akaora Barcode Studio's web app
(https://barcodestudio.akaoratechnologies.in/) remain configured. Other apps
explicitly show that platform and download information is not listed. Feature descriptions
are proposed catalog copy based on the supplied app names, screenshots and prior
information; verify against each production release before publishing.

BRANDING
The seven original app icons are preserved. The newly approved Akaora App
Store icon is used in the shared header, footer, favicon, Apple touch icon,
and updated social thumbnail. Both thumbnail filenames contain the new image. No installer files or custom backend are bundled. Authentication uses the
configured Firebase project; the website links to existing apps.

STORE THEME
The shared store primary CTA and active navigation use #064EFF via
--store-primary. Original hero text gradients, soft catalog buttons, platform
and category accents, and every app page's own accent and tint are preserved.

ACCOUNT ACCESS (Firebase Authentication)
---------------------------------------
The user icon opens dedicated SPA sign-in, create-account and password-reset pages.
Browsing apps does not require authentication. The home hero app icons now link
straight to their individual SPA routes.

Firebase project: akaora-app-store. The supplied public web configuration
is already installed in firebase-config.js. Do not paste the original module
script again: account.js initializes the Firebase app once. No admin key is needed.

Before enabling real sign-in:
1. Open https://console.firebase.google.com/project/akaora-app-store/authentication
   and click Get started if Authentication has not been initialized.
2. Firebase Console > Authentication > Sign-in method: enable Email/Password and
   Google. For Google, select a project support email. Configure the email
   verification/reset templates and password policy as appropriate.
3. Authentication > Settings > Authorized domains: add
   appstore.akaoratechnologies.in (hostname only), and your GitHub Pages
   hostname if it is also used to access the store.
   For development add localhost explicitly if needed. Use HTTPS in production.
4. Upload all website files, including firebase-config.js and account.js. The
   browser loads Firebase's pinned SDK from Google's CDN only when configured.
5. On the actual deployed site, test account creation, verification, login,
   password reset, Google popup, reload persistence, and logout with a test user.
   User accounts here are not automatically shared with other Akaora apps.
   No passwords are stored by this website's own code. Firebase handles them.
   Review privacy policy and account lifecycle requirements before public launch.

The configured site uses the pinned Firebase JS SDK 13.4.0. If it cannot initialize,
forms show an unavailable state and do not submit passwords. No mock login is
shipped. Google sign-in opens a popup; use a normal browser with popups allowed.
Analytics is initialized only on supported browsers and independently of Auth.
Set AKAORA_ANALYTICS_ENABLED=false in firebase-config.js if you do not want
Analytics collection; review consent/privacy requirements before publishing.
Provider enablement, authorized domains, and real sign-in must be verified in
your deployed site. These project settings cannot be changed by the ZIP itself.

CUSTOM CONTEXT MENU
-------------------
Right-click on non-editable store content for the Akaora menu. App cards and
hero icons also offer app-specific actions. Shift+F10 or the context-menu key
opens the menu from the focused item; arrow keys and Escape are supported.
Search and account inputs retain native selection and editing menus.
Non-editable content has text selection disabled. This is a UX preference,
not security or copy protection. Browser developer tools are not blocked.
