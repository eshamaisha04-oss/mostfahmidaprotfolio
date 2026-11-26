/* ========= EDIT YOUR INFORMATION HERE ========= */
const CONFIG = {
  email: "eshamaisha04@gmail.com",
  location: "Dhaka, Bangladesh",
  facebook: "https://www.facebook.com/mostfahmida16",
  instagram: "https://www.instagram.com/fahmida_1607/",
  github: "https://github.com/eshamaisha04-oss/Downloads",
  linkedin: "https://www.linkedin.com/in/maisha-esha-a3806b44a",
  formEndpoint: "" // optional: Formspree URL, e.g. "https://formspree.io/f/xxxx". Empty = opens your email app.
};

const TYPED = ["Software Engineer","Cybersecurity Enthusiast","Ethical Hacker","Web Developer","Technology Enthusiast"];

const TIMELINE = [
  {t:"B.Sc. in Software Engineering",o:"Daffodil International University",i:"fa-graduation-cap",x:"Semester-wise CGPA: Summer 2025 – 3.75, Fall 2025 – 3.31, Spring 2026 – 3.67, Summer 2026 – 3.77.",k:["C","Java","Python","Web"]},
  {t:"HSC – Golden A+ (GPA 5.00)",o:"Uttara High School and College",i:"fa-book-open",x:"Completed higher secondary education with the highest GPA.",k:["Academics"]},
  {t:"SSC – Golden A+ (GPA 5.00)",o:"Uttara High School and College",i:"fa-book",x:"Completed secondary education with the highest GPA.",k:["Academics"]},
  {t:"PSC & JSC – Golden A+",o:"Uttara High School and College",i:"fa-school",x:"Achieved Golden A+ in both PSC and JSC examinations.",k:["Academics"]}
];

// level = real proficiency %; set to null to hide the percentage
const SKILLS = {
  "Programming":[["C","fa-solid fa-c",70],["Java","fa-brands fa-java",65],["Python","fa-brands fa-python",65]],
  "Web Development":[["HTML","fa-brands fa-html5",80],["CSS","fa-brands fa-css3-alt",75],["JavaScript","fa-brands fa-js",60]],
  "Database":[["MySQL","fa-solid fa-database",60]],
  "Tools":[["Git","fa-brands fa-git-alt",60],["GitHub","fa-brands fa-github",60],["VS Code","fa-solid fa-code",80]],
  "Cybersecurity":[["Networking Fundamentals","fa-solid fa-network-wired",50],["Linux Fundamentals","fa-brands fa-linux",50],["Web Security Fundamentals","fa-solid fa-shield-halved",45]]
};

// live/code: add real URLs only. Buttons appear only when a URL exists.
// cat: web | software | ai | other
const PROJECTS = [
  {n:"SpaceSkribble",c:"web",i:"fa-rocket",d:"Interactive astronomy drawing and guessing game.",t:["HTML","CSS","JavaScript"],live:"",code:""},
  {n:"Educational Space Simulation Game",c:"software",i:"fa-user-astronaut",d:"A learning game about space and the solar system.",t:["Game","Education"],live:"",code:""},
  {n:"Student Management System",c:"software",i:"fa-users-gear",d:"Manage student records with a database back end.",t:["Java","MySQL"],live:"",code:""},
  {n:"Database Management System",c:"other",i:"fa-database",d:"Academic project on designing and querying databases.",t:["MySQL","SQL"],live:"",code:""},
  {n:"Personal Portfolio Website",c:"web",i:"fa-id-card",d:"This responsive dark glassmorphism portfolio.",t:["HTML","CSS","JavaScript"],live:"",code:""}
];
const CATS = {all:"All Projects",web:"Web Development",software:"Software Projects",ai:"AI & Technology",other:"Other Projects"};

const SERVICES = [
  {n:"Web Development",i:"fa-laptop-code",d:"Responsive websites built with clean code.",f:["HTML, CSS, JavaScript","Responsive layouts","Clean structure"]},
  {n:"Frontend Development",i:"fa-window-maximize",d:"Interactive user interfaces.",f:["Modern UI","Animations","Cross-device support"]},
  {n:"UI/UX Design",i:"fa-pen-ruler",d:"Simple, readable and attractive designs.",f:["Layout planning","Color systems","User-friendly flow"]},
  {n:"Software Development",i:"fa-terminal",d:"Programs written in C, Java and Python.",f:["Problem solving","Database use","Version control"]}
];

const ACHIEVEMENTS = [
  {n:"Academic Achievements",i:"fa-medal",d:"Golden A+ (GPA 5.00) in PSC, JSC, SSC and HSC."},
  {n:"B.Sc. in Software Engineering",i:"fa-graduation-cap",d:"Currently studying at Daffodil International University."},
  {n:"Programming Practice",i:"fa-keyboard",d:"Practising problem solving in C, Java and Python."},
  {n:"Web Development",i:"fa-laptop-code",d:"Building responsive pages with HTML, CSS and JavaScript."},
  {n:"Cybersecurity Learning",i:"fa-user-shield",d:"Learning networking, Linux and web security fundamentals."},
  {n:"Technical Projects",i:"fa-diagram-project",d:"Academic and personal projects listed in the Projects section."}
  // Add hackathons, certificates, courses: {n:"Title",i:"fa-certificate",d:"Details",img:"images/cert1.jpg"}
];

// username/url: add your real accounts. Empty = shows "Profile coming soon".
// Academic results shown in the Results section (edit freely)
const SCHOOL = [["PSC","Primary School Certificate"],["JSC","Junior School Certificate"],["SSC","Secondary School Certificate"],["HSC","Higher Secondary Certificate"]];
const SCHOOL_ORG = "Uttara High School and College", SCHOOL_GPA = 5.00;
const UNI = { name:"B.Sc. in Software Engineering", org:"Daffodil International University", scale:4, sems:[["Summer 2025",3.75],["Fall 2025",3.31],["Spring 2026",3.67],["Summer 2026",3.77]] };

const CP = [
  {n:"Beecrowd",i:"fa-flag-checkered",user:"",url:"",stat:""},
  {n:"Codeforces",i:"fa-chart-simple",user:"",url:"",stat:""},
  {n:"LeetCode",i:"fa-code-branch",user:"",url:"",stat:""},
  {n:"HackerRank",i:"fa-hackerrank-placeholder",user:"",url:"",stat:""}
];
/* ========= END OF EDITABLE AREA ========= */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (h) => { const t = document.createElement("template"); t.innerHTML = h.trim(); return t.content.firstChild; };
const tags = (a) => `<div class="tags">${a.map(x => `<span>${x}</span>`).join("")}</div>`;
const add = (id, items, fn) => { const box = $(id); items.forEach(x => box.append(el(fn(x)))); };

/* socials */
const SOC = [["facebook","fa-brands fa-facebook-f","Facebook"],["instagram","fa-brands fa-instagram","Instagram"],["github","fa-brands fa-github","GitHub"],["linkedin","fa-brands fa-linkedin-in","LinkedIn"]];
$$("[data-socials]").forEach(b => {
  SOC.forEach(([k, ic, l]) => CONFIG[k] && b.append(el(`<a href="${CONFIG[k]}" target="_blank" rel="noopener" aria-label="${l}"><i class="${ic}"></i></a>`)));
  b.append(el(`<a href="mailto:${CONFIG.email}" aria-label="Email"><i class="fa-solid fa-envelope"></i></a>`));
});

/* render sections */
add("#timeline", TIMELINE, x => `<div class="card exp reveal"><span class="ib"><i class="fa-solid ${x.i}"></i></span><div><h3>${x.t}</h3><p class="org"><i class="fa-solid fa-building"></i>${x.o}</p><p>${x.x}</p>${tags(x.k)}</div></div>`);
const sg = $("#skillGrid");
Object.entries(SKILLS).forEach(([c, a]) => { sg.append(el(`<h3 class="cat reveal">${c}</h3>`)); a.forEach(([n, ic, v]) => sg.append(el(`<div class="card skill reveal"><span class="ib"><i class="${ic}"></i></span><h4>${n}</h4><div class="bar"><i data-w="${v}"></i></div><small>${v}%</small></div>`))); });
const sv = $("#serviceGrid");
SERVICES.forEach((x, i) => sv.append(el(`<div class="card svc reveal"><span class="num">0${i + 1}</span><span class="ib"><i class="fa-solid ${x.i}"></i></span><h3>${x.n}</h3><p>${x.d}</p><ul>${x.f.map(f => `<li><i class="fa-solid fa-circle-check"></i>${f}</li>`).join("")}</ul></div>`)));
add("#achGrid", ACHIEVEMENTS, x => `<div class="card reveal">${x.img ? `<img src="${x.img}" alt="${x.n}" loading="lazy">` : `<span class="ib"><i class="fa-solid ${x.i}"></i></span>`}<h3 style="margin-top:14px">${x.n}</h3><p style="color:var(--muted)">${x.d}</p></div>`);
add("#cpGrid", CP, x => `<div class="card cpc reveal"><span class="ib"><i class="fa-solid ${x.i.includes("placeholder") ? "fa-laptop-code" : x.i}"></i></span><h3>${x.n}</h3><p class="meta">${x.user ? "@" + x.user : "Profile coming soon"}</p>${x.stat ? `<p>${x.stat}</p>` : ""}${x.url ? `<a class="btn ghost" href="${x.url}" target="_blank" rel="noopener">View Profile</a>` : ""}</div>`);
$("#contactInfo").innerHTML = `<h3>Let’s work together!</h3><p class="sub">Have a project, collaboration idea, or opportunity? Feel free to contact me.</p>` + [
  ["fa-solid fa-envelope", "Email", `<a href="mailto:${CONFIG.email}">${CONFIG.email}</a>`],
  CONFIG.linkedin && ["fa-brands fa-linkedin-in", "LinkedIn", `<a href="${CONFIG.linkedin}" target="_blank" rel="noopener">LinkedIn</a>`],
  CONFIG.github && ["fa-brands fa-github", "GitHub", `<a href="${CONFIG.github}" target="_blank" rel="noopener">GitHub</a>`],
  ["fa-brands fa-facebook-f", "Facebook", `<a href="${CONFIG.facebook}" target="_blank" rel="noopener">mostfahmida16</a>`],
  ["fa-brands fa-instagram", "Instagram", `<a href="${CONFIG.instagram}" target="_blank" rel="noopener">fahmida_1607</a>`],
  ["fa-solid fa-location-dot", "Location", CONFIG.location]
].filter(Boolean).map(([ic, l, v]) => `<div class="crow"><span class="ib"><i class="${ic}"></i></span><div><small>${l}</small><b>${v}</b></div></div>`).join("");

/* projects + filter */
const pg = $("#projectGrid"), fb = $("#filters");
function drawProjects(cat) {
  pg.innerHTML = "";
  PROJECTS.filter(p => cat === "all" || p.c === cat).forEach(p => pg.append(el(`<article class="card proj"><div class="thumb"><i class="fa-solid ${p.i}"></i></div><div class="proj-body"><h3>${p.n}</h3><p>${p.d}</p>${tags(p.t)}<div class="proj-btns">${p.live ? `<a class="btn primary" href="${p.live}" target="_blank" rel="noopener">Live Demo</a>` : ""}${p.code ? `<a class="btn ghost" href="${p.code}" target="_blank" rel="noopener"><i class="fa-brands fa-github"></i> Source Code</a>` : ""}</div>${!p.live && !p.code ? `<p class="note">Links coming soon.</p>` : ""}</div></article>`)));
  if (!pg.children.length) pg.innerHTML = `<p class="note">No projects in this category yet.</p>`;
}
Object.entries(CATS).forEach(([k, v]) => { const b = el(`<button class="${k === "all" ? "on" : ""}">${v}</button>`); b.onclick = () => { $$("button", fb).forEach(x => x.classList.remove("on")); b.classList.add("on"); drawProjects(k); }; fb.append(b); });
drawProjects("all");

/* typing */
let wi = 0, ci = 0, del = false; const typed = $("#typed");
(function type() {
  const w = TYPED[wi]; typed.textContent = w.slice(0, ci);
  if (!del && ci++ === w.length) { del = true; return setTimeout(type, 1400); }
  if (del && --ci < 0) { del = false; ci = 0; wi = (wi + 1) % TYPED.length; }
  setTimeout(type, del ? 40 : 85);
})();

/* results timeline + charts */
const rtl = $("#rtl");
SCHOOL.forEach(([l, t], i) => rtl.append(el(`<div class="ritem" style="--d:${i * .6 + .4}s"><span class="rdot"></span><div class="card"><span class="rlvl">${l}</span><h3>${t}</h3><p class="org">${SCHOOL_ORG}</p><span class="rgpa">${SCHOOL_GPA.toFixed(2)}</span><small>GPA · Golden A+</small></div></div>`)));
rtl.append(el(`<div class="ritem" style="--d:${SCHOOL.length * .6 + .4}s"><span class="rdot"></span><div class="card"><span class="rlvl">UNIVERSITY</span><h3>${UNI.name}</h3><p class="org">${UNI.org}</p>${tags(UNI.sems.map(([s, v]) => `${s}: ${v.toFixed(2)}`))}</div></div>`));
const bars = (id, data, max) => data.forEach(([l, v]) => $(id).append(el(`<div class="bcol"><span class="bval">${v.toFixed(2)}</span><div class="bbar"><i style="--h:${(v / max * 100).toFixed(1)}%"></i></div><small>${l}</small></div>`)));
bars("#schoolBars", SCHOOL.map(([l]) => [l, SCHOOL_GPA]), 5);
bars("#uniBars", UNI.sems, UNI.scale);

/* reveal, bars, counters */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in");
  $$("[data-w]", e.target).forEach(b => b.style.width = b.dataset.w + "%");
  io.unobserve(e.target);
}), { threshold: .15 });
$$(".reveal").forEach(n => io.observe(n));
const co = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const n = e.target, max = +n.dataset.count; let v = 0;
  const id = setInterval(() => { n.textContent = ++v; if (v >= max) clearInterval(id); }, 250);
  co.unobserve(n);
}));
$$("[data-count]").forEach(n => co.observe(n));

/* nav: active link, mobile menu, scroll-to-top */
const links = $$(".menu a"), menu = $("#menu"), burger = $("#burger");
burger.onclick = () => { const o = menu.classList.toggle("open"); burger.setAttribute("aria-expanded", o); };
links.forEach(a => a.addEventListener("click", () => { menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); }));
const so = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && links.forEach(a => a.classList.toggle("active", a.hash === "#" + e.target.id))), { rootMargin: "-45% 0px -50% 0px" });
$$("main section").forEach(s => so.observe(s));
const toTopBtn = $("#toTop"); toTopBtn.onclick = () => scrollTo({ top: 0, behavior: "smooth" });
addEventListener("scroll", () => toTopBtn.classList.toggle("show", scrollY > 600), { passive: true });
$("#year").textContent = new Date().getFullYear();

/* contact form (honest: only says "sent" when a real endpoint accepted it) */
const form = $("#form"), msg = $("#formMsg");
form.addEventListener("submit", async e => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(form)); let bad = false;
  $$("input,textarea", form).forEach(i => { const v = i.value.trim(); const x = !v || (i.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)); i.classList.toggle("invalid", x); bad ||= x; });
  if (bad) { msg.className = "err"; msg.textContent = "Please fill in every field and enter a valid email address."; return; }
  if (CONFIG.formEndpoint) {
    try {
      const r = await fetch(CONFIG.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(f) });
      if (!r.ok) throw 0;
      msg.className = "ok"; msg.textContent = "Message sent. Thank you!"; form.reset();
    } catch { msg.className = "err"; msg.textContent = "Could not send the message. Please email me directly."; }
  } else {
    location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(f.subject)}&body=${encodeURIComponent(`${f.message}\n\nFrom: ${f.name} (${f.email})`)}`;
    msg.className = "ok"; msg.textContent = "Opening your email app. Press send there to deliver the message.";
  }
});

/* background network canvas */
(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const c = $("#network"), x = c.getContext("2d"); let w, h, pts;
  const init = () => { w = c.width = innerWidth; h = c.height = innerHeight; pts = Array.from({ length: Math.min(95, w / 16) }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .3, vy: (Math.random() - .5) * .3 })); };
  init(); addEventListener("resize", init);
  (function draw() {
    x.clearRect(0, 0, w, h);
    pts.forEach((p, i) => {
      p.x = (p.x + p.vx + w) % w; p.y = (p.y + p.vy + h) % h;
      x.fillStyle = "rgba(255,150,200,.75)"; x.beginPath(); x.arc(p.x, p.y, 2.2, 0, 7); x.fill();
      for (let j = i + 1; j < pts.length; j++) { const d = Math.hypot(p.x - pts[j].x, p.y - pts[j].y); if (d < 160) { x.strokeStyle = `rgba(255,150,200,${.22 * (1 - d / 160)})`; x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(pts[j].x, pts[j].y); x.stroke(); } }
    });
    requestAnimationFrame(draw);
  })();
})();


/* Certificates are static content supplied by the portfolio owner. */
const CERTIFICATES = [
  {title:'Web Development',issuer:'Daffodil International University',date:'20 May 2024',category:'Development',file:'web-development'},
  {title:'Workshop on Artificial Intelligence & Machine Learning',issuer:'Daffodil International University',date:'10 May 2024',category:'Workshops',file:'ai-ml-workshop'},
  {title:'Google Data Analytics Professional Certificate',issuer:'Coursera',date:'15 April 2024',category:'Data & Digital Skills',file:'google-data-analytics'},
  {title:'CS50: Introduction to Computer Science',issuer:'Harvard University · edX',date:'22 March 2024',category:'Development',file:'harvard-cs50'},
  {title:'Empowering Communities. Changing Lives',issuer:'UN Volunteers',date:'30 January 2024',category:'Volunteering',file:'un-volunteers'},
  {title:'The Fundamentals of Digital Marketing',issuer:'Google Digital Garage',date:'10 May 2024',category:'Data & Digital Skills',file:'digital-marketing'},
  {title:'Microsoft Office 365 Fundamentals',issuer:'Microsoft · Certificate of Completion',date:'15 May 2024',category:'Data & Digital Skills',file:'office-365'},
  {title:'Microsoft Office 365 Fundamentals — Achievement',issuer:'Microsoft Learn · Certificate of Achievement',date:'15 May 2024',category:'Data & Digital Skills',file:'office-365-achievement'},
  {title:'Introduction to Cybersecurity',issuer:'Microsoft Learn',date:'12 May 2024',category:'Cybersecurity',file:'intro-cybersecurity'},
  {title:'Google Digital Skills for Everyday Tasks',issuer:'Grow with Google',date:'18 May 2024',category:'Data & Digital Skills',file:'google-digital-skills'}
];
const certificateViewer = $('#certificateViewer');
let lastCertificateButton;
function openCertificate(certificate, button) {
  lastCertificateButton = button;
  $('#viewerTitle').textContent = certificate.title;
  $('#viewerImage').src = '/certificates/' + certificate.file + '.png';
  $('#viewerImage').alt = certificate.title + ' certificate awarded to Most Fahmida';
  $('#viewerDownload').href = '/certificates/' + certificate.file + '.png';
  $('#viewerDownload').download = certificate.file + '.png';
  certificateViewer.showModal();
  document.body.style.overflow = 'hidden';
}
$('.viewer-close').addEventListener('click', () => certificateViewer.close());
certificateViewer.addEventListener('click', event => {
  if (event.target === certificateViewer) {
    const bounds = certificateViewer.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) certificateViewer.close();
  }
});
certificateViewer.addEventListener('close', () => {
  document.body.style.overflow = '';
  lastCertificateButton?.focus();
});
const certificateFilters = $('#achievementFilters');
function drawCertificates(category) {
  const grid = $('#certificateGrid');
  grid.replaceChildren();
  const certificates = CERTIFICATES.filter(c => category === 'All' || c.category === category);
  $('#achievementCount').textContent = `${certificates.length} ${certificates.length === 1 ? 'certificate' : 'certificates'} · ${category === 'All' ? 'All achievements' : category}`;
  certificates.forEach(c => {
    const path = '/certificates/' + c.file + '.png';
    const card = el(`<article class="card certificate-card"><button type="button" class="certificate-image" aria-label="View ${c.title} certificate"><img src="/.netlify/images?url=${encodeURIComponent(path)}&w=800&fm=webp&q=85" alt="${c.title} certificate awarded to Most Fahmida" loading="lazy" width="800" height="540"></button><div class="certificate-body"><span class="cert-category">${c.category}</span><h3>${c.title}</h3><p>${c.issuer}</p><p>${c.date}</p><div class="btns"><button type="button" class="btn ghost view-certificate">View certificate <i class="fa-solid fa-expand"></i></button><a class="btn ghost" href="${path}" download="${c.file}.png">Download <i class="fa-solid fa-download"></i></a></div></div></article>`);
    card.querySelectorAll('button').forEach(button => button.addEventListener('click', () => openCertificate(c, button)));
    grid.append(card);
  });
}
['All', ...new Set(CERTIFICATES.map(c => c.category))].forEach(category => {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = category === 'All' ? 'All Achievements' : category;
  button.className = category === 'All' ? 'on' : '';
  button.setAttribute('aria-pressed', String(category === 'All'));
  button.addEventListener('click', () => {
    certificateFilters.querySelectorAll('button').forEach(b => {
      b.classList.toggle('on', b === button);
      b.setAttribute('aria-pressed', String(b === button));
    });
    drawCertificates(category);
  });
  certificateFilters.append(button);
});
drawCertificates('All');
