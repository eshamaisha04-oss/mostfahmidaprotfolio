# Most Fahmida — Portfolio

A responsive personal portfolio for Most Fahmida, a Software Engineering student at Daffodil International University. It includes academic results, skills, projects, services, individual achievement certificates, social links, and a downloadable CV.

Built with HTML, CSS, and vanilla JavaScript. Netlify serves the static site and optimizes certificate previews through its Image CDN. No build step or database is required.

## Local development

Run `netlify dev --port 8889` from the project root and open http://localhost:8889. The Netlify CLI is required for local Image CDN emulation.

Edit `public/index.html` for page content, `public/styles.css` for styling, and `public/app.js` for portfolio data and interactions. The contact form opens the visitor's email app; the visitor must send the email there.

The CV lives in `public/downloads/Most-Fahmida-CV.pdf`. Individual certificate images live in `public/certificates/`.
