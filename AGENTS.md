# Project architecture

This is a static portfolio adapted from the owner's supplied complete HTML, without a framework or build step. Netlify publishes `public/` as configured in `netlify.toml`.

- `public/index.html`: semantic page sections, navigation, metadata, certificate dialog, and contact form.
- `public/styles.css`: original responsive portfolio styling plus the individual certificate gallery.
- `public/app.js`: portfolio data, section rendering, filters, dialogs, animations, social links, and email-app contact handling.
- `public/images/`: portrait images extracted from the supplied HTML.
- `public/certificates/`: standalone certificates and individual crops from supplied collages.
- `public/downloads/`: the latest owner-supplied CV served as a downloadable PDF.

Keep the owner's information and supplied dark pink design. Use same-origin download links with the download attribute. Certificate thumbnails use Netlify Image CDN; full-size viewing and downloads use originals. Keep certificates as individual images, not collages. The two Office 365 images are distinct supplied completion and achievement certificates. Certificate data is curated static content, not persisted application state.

Maintain keyboard access, native dialog Escape behavior, focus restoration, mobile layouts, and reduced-motion support. Social links open safely in new tabs. The existing contact form launches an email client and must not claim a message was delivered. Do not add external storage or contact services without a request.

The requested site rename to mostfahmidadev was attempted through Netlify but returned Unauthorized. Do not claim the address was changed.
