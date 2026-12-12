/* =========================================================
   AceStar Digital — shared header, footer & interactions
   Edit SITE below to change contact details everywhere.
   ========================================================= */
const SITE = {
  name: "AceStar Digital",
  phone: "+91 93263 91157",
  phoneHref: "tel:+919326391157",
  whatsapp: "919326391157",          // country code + number, digits only
  email: "info@acestardigital.com",
  address: "Shop 2, Plot 69, Tulsi Aura, Sector 21, Ulwe, Navi Mumbai",
  branch: "Tempo Stand, 20, Amrit Nagar, Sabhawto ki Dhani 25, Jodhpur, Rajasthan 342001",
  udaipur: "47, Panch Devi Marg, Cheerwa, Chandpole, Ambamata, Udaipur, Rajasthan",
  hours: "Mon – Sat, 10:00 AM – 7:00 PM",
};

const ICONS = {
  seo: '<path d="M11 4a7 7 0 1 0 4.2 12.6L20 21.4 21.4 20l-4.8-4.8A7 7 0 0 0 11 4Zm0 2a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm-2.5 6.5 2-2 1.5 1.5 2.5-3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  ads: '<path d="M3 11v2a2 2 0 0 0 2 2h1l2 5h2l-1.5-5H9l8 4V5L9 9H5a2 2 0 0 0-2 2Zm16-2.5a4 4 0 0 1 0 7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  meta: '<path d="M3 15.5C3 10 5.5 6 8 6c3 0 5 6 8 6s3-3 3-3m-16 6.5C3 17.5 4 19 5.5 19c3 0 4.5-8 6.5-8m9 4.5c0 2-1 3.5-2.5 3.5-3 0-4.5-8-6.5-8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  social: '<path d="M7 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm16-7a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm0 14a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM6.7 10.7l10.6-4.4M6.7 13.3l10.6 4.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  web: '<path d="M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5Zm0 3h18M6 5.5h.01M8.5 5.5h.01M9 13l-2 2 2 2m6-4 2 2-2 2m-2-5-2 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  ecom: '<path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h9.2a1 1 0 0 0 1-.8L20 8H6.2M10 20a1 1 0 1 1-2 0 1 1 0 0 1 2 0Zm9 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  video: '<path d="M3 7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Zm14 3 4-2.5v9L17 14M8.5 9.5v5l4-2.5-4-2.5Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  ai: '<path d="M9 3v2m6-2v2M9 19v2m6-2v2M3 9h2m-2 6h2m14-6h2m-2 6h2M7 5h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm5.5 4 1 2.5L16 12.5l-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1 1-2.5Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  brand: '<path d="M12 3a9 9 0 1 0 0 18c1 0 1.5-.7 1.5-1.5 0-.4-.2-.8-.4-1.1-.3-.3-.4-.6-.4-1 0-.8.7-1.4 1.5-1.4H16a5 5 0 0 0 5-5c0-4.4-4-8-9-8Zm-5 9h.01M9 7.5h.01M15 7.5h.01M17.5 11h.01" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  mail: '<path d="M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6Zm0 1 9 6 9-6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  star: '<path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9L12 2.5Z" fill="currentColor"/>',
  arrow: '<path d="M5 12h14m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
  chev: '<path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  clock: '<path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13v4l3 2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  chart: '<path d="M4 20V10m6 10V4m6 16v-7m6 7H2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Zm-3 9 2 2 4-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  users: '<path d="M16 19v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1m20 0v-1a4 4 0 0 0-3-3.9M15 3.1a4 4 0 0 1 0 7.8M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  wa: '<path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2l-.4-.3Z"/>',
  ig: '<path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm9 4.5h.01M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  fb: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v7h4v-7h3l1-4h-4V8Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  li: '<path d="M4 9h4v11H4V9Zm2-5a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm4 5h4v1.6A4 4 0 0 1 20 13v7h-4v-6a2 2 0 0 0-4 0v6h-2V9Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
  yt: '<path d="M21 8.5a3 3 0 0 0-2-2C17.3 6 12 6 12 6s-5.3 0-7 .5a3 3 0 0 0-2 2A30 30 0 0 0 2.5 12 30 30 0 0 0 3 15.5a3 3 0 0 0 2 2c1.7.5 7 .5 7 .5s5.3 0 7-.5a3 3 0 0 0 2-2 30 30 0 0 0 .5-3.5 30 30 0 0 0-.5-3.5ZM10 15V9l5 3-5 3Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  close: '<path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
};
const svg = (name) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[name] || ""}</svg>`;

const SERVICES = [
  { id: "seo", icon: "seo", name: "SEO", short: "Rank on page one of Google" },
  { id: "google-ads", icon: "ads", name: "Google Ads", short: "High-intent leads on demand" },
  { id: "meta-ads", icon: "meta", name: "Meta Ads", short: "Facebook & Instagram campaigns" },
  { id: "social", icon: "social", name: "Social Media", short: "Content, community & growth" },
  { id: "websites", icon: "web", name: "Website Design", short: "Fast sites that convert" },
  { id: "ecommerce", icon: "ecom", name: "E-Commerce", short: "Stores built to sell" },
  { id: "content", icon: "video", name: "Video & Content", short: "Reels, shoots & copywriting" },
  { id: "ai-automation", icon: "ai", name: "AI Automation", short: "Chatbots, CRM & workflows" },
  { id: "branding", icon: "brand", name: "Branding & Design", short: "Logos, identity & creatives" },
  { id: "email-whatsapp", icon: "mail", name: "Email & WhatsApp", short: "Nurture leads automatically" },
];

function renderHeader() {
  const el = document.getElementById("site-header");
  if (!el) return;
  const page = document.body.dataset.page;
  const ddItems = SERVICES.map(
    (s) => `<a href="/${s.id}"><span class="ico">${svg(s.icon)}</span><span><strong>${s.name}</strong><span>${s.short}</span></span></a>`
  ).join("");
  el.className = "header";
  el.innerHTML = `
  <nav class="nav container" aria-label="Main">
    <a href="/" class="logo" aria-label="${SITE.name} home">
      <img class="logo-img" src="images/logo.png" alt="AceStar Digital logo" width="48" height="48">
      <span>AceStar<small>Digital</small></span>
    </a>
    <ul class="nav-links" id="nav-links">
      <li><a href="/" class="${page === "home" ? "active" : ""}">Home</a></li>
      <li class="has-dd">
        <a href="/services" class="${page === "services" ? "active" : ""}" data-dd>Services ${svg("chev").replace("<svg", '<svg class="chev"')}</a>
        <div class="dropdown">${ddItems}</div>
      </li>
      <li><a href="/#pricing">Pricing</a></li>
      <li><a href="/blog" class="${page === "blog" ? "active" : ""}">Blog</a></li>
      <li><a href="/about" class="${page === "about" ? "active" : ""}">About</a></li>
      <li><a href="/contact" class="${page === "contact" ? "active" : ""}">Contact</a></li>
      <li class="mobile-cta"><a href="/contact" class="btn btn--primary btn--block">Get a Free Audit</a></li>
    </ul>
    <div class="nav-cta">
      <a href="/contact" class="btn btn--primary">Get a Free Audit ${svg("arrow")}</a>
      <button class="burger" id="burger" aria-label="Open menu" aria-expanded="false">${svg("menu")}</button>
    </div>
  </nav>`;
}

function renderFooter() {
  const el = document.getElementById("site-footer");
  if (!el) return;
  const year = new Date().getFullYear();
  el.className = "footer";
  el.innerHTML = `
  <div class="container">
    <div class="footer-grid">
      <div class="about">
        <a href="/" class="logo"><img class="logo-img" src="images/logo.png" alt="AceStar Digital logo" width="48" height="48"><span>AceStar<small>Digital</small></span></a>
        <p><strong>#1 Digital Marketing Agency</strong><br>A full-service digital marketing & AI automation agency helping businesses get found, get leads and grow — all under one roof.</p>
        <div class="socials">
          <a href="#" aria-label="Instagram">${svg("ig")}</a>
          <a href="#" aria-label="Facebook">${svg("fb")}</a>
          <a href="https://www.linkedin.com/company/acestardigital/" target="_blank" rel="noopener" aria-label="LinkedIn">${svg("li")}</a>
          <a href="#" aria-label="YouTube">${svg("yt")}</a>
        </div>
      </div>
      <div>
        <h4>Services</h4>
        <ul>${SERVICES.slice(0, 7).map((s) => `<li><a href="/${s.id}">${s.name}</a></li>`).join("")}</ul>
      </div>
      <div>
        <h4>Company</h4>
        <ul>
          <li><a href="/about">About Us</a></li>
          <li><a href="/blog">Blog</a></li>
          <li><a href="/ai-automation">AI Automation</a></li>
          <li><a href="/branding">Branding</a></li>
          <li><a href="/email-whatsapp">Email & WhatsApp</a></li>
          <li><a href="/#pricing">Pricing</a></li>
          <li><a href="/#faq">FAQ</a></li>
          <li><a href="/contact">Contact</a></li>
        </ul>
      </div>
      <div>
        <h4>Locations</h4>
        <ul>
          <li><a href="/digital-marketing-agency-navi-mumbai">Navi Mumbai</a></li>
          <li><a href="/digital-marketing-agency-jodhpur">Jodhpur</a></li>
          <li><a href="/seo-company-jodhpur">SEO Company Jodhpur</a></li>
          <li><a href="/website-design-company-jodhpur">Website Design Jodhpur</a></li>
          <li><a href="/digital-marketing-agency-udaipur">Udaipur</a></li>
          <li><a href="/seo-company-udaipur">SEO Company Udaipur</a></li>
          <li><a href="/website-design-company-udaipur">Website Design Udaipur</a></li>
          <li><a href="/digital-marketing-agency-pune">Pune</a></li>
          <li><a href="/digital-marketing-agency-jaipur">Jaipur</a></li>
        </ul>
      </div>
      <div>
        <h4>Get in touch</h4>
        <ul>
          <li><a href="${SITE.phoneHref}">${SITE.phone}</a></li>
          <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
          <li><strong>Navi Mumbai:</strong> ${SITE.address}</li>
          <li><strong>Jodhpur:</strong> ${SITE.branch}</li>
          <li><strong>Udaipur:</strong> ${SITE.udaipur}</li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© ${year} ${SITE.name}. All rights reserved.</span>
      <span><a href="/privacy">Privacy Policy</a> &nbsp;·&nbsp; <a href="#">Terms</a></span>
    </div>
  </div>`;

  const wa = document.createElement("a");
  wa.className = "wa-float";
  wa.href = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent("Hi AceStar Digital, I'd like to grow my business online.")}`;
  wa.target = "_blank";
  wa.rel = "noopener";
  wa.setAttribute("aria-label", "Chat on WhatsApp");
  wa.innerHTML = svg("wa");
  document.body.appendChild(wa);
}

function fillIcons() {
  document.querySelectorAll("[data-icon]").forEach((n) => { n.innerHTML = svg(n.dataset.icon); });
  document.querySelectorAll("[data-site]").forEach((n) => {
    const k = n.dataset.site;
    n.textContent = SITE[k];
    if (k === "phone") n.href = SITE.phoneHref;
    if (k === "email") n.href = `mailto:${SITE.email}`;
  });
}

function initInteractions() {
  const header = document.getElementById("site-header");
  const onScroll = () => header && header.classList.toggle("scrolled", window.scrollY > 20);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const burger = document.getElementById("burger");
  const links = document.getElementById("nav-links");
  if (burger && links) {
    burger.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      burger.setAttribute("aria-expanded", open);
      burger.innerHTML = svg(open ? "close" : "menu");
      document.body.style.overflow = open ? "hidden" : "";
    });
    links.querySelector("[data-dd]").addEventListener("click", (e) => {
      if (window.innerWidth <= 880) { e.preventDefault(); e.currentTarget.parentElement.classList.toggle("open"); }
    });
    links.querySelectorAll(".dropdown a, .nav-links > li:not(.has-dd) a").forEach((a) =>
      a.addEventListener("click", () => {
        links.classList.remove("open");
        burger.innerHTML = svg("menu");
        document.body.style.overflow = "";
      })
    );
  }

  // Reveal on scroll
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((n) => io.observe(n));

  // Counters
  const co = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target, end = parseFloat(el.dataset.count), suffix = el.dataset.suffix || "";
      const t0 = performance.now(), dur = 1600;
      const tick = (t) => {
        const p = Math.min((t - t0) / dur, 1), v = end * (1 - Math.pow(1 - p, 3));
        el.textContent = (end % 1 ? v.toFixed(1) : Math.round(v)) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      co.unobserve(el);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll("[data-count]").forEach((n) => co.observe(n));

  // Card spotlight
  document.querySelectorAll(".card").forEach((c) =>
    c.addEventListener("pointermove", (e) => {
      const r = c.getBoundingClientRect();
      c.style.setProperty("--mx", `${e.clientX - r.left}px`);
      c.style.setProperty("--my", `${e.clientY - r.top}px`);
    })
  );

  // Services page: highlight active sub-nav
  const subLinks = document.body.dataset.service ? [] : document.querySelectorAll(".svc-nav a");
  if (subLinks.length) {
    const so = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          subLinks.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `/${e.target.id}`));
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll(".svc[id]").forEach((s) => so.observe(s));
  }

  // Contact form -> emails the enquiry and opens WhatsApp
  const form = document.getElementById("enquiry-form");
  if (form) {
    const params = new URLSearchParams(location.search);
    if (params.get("service")) {
      const box = form.querySelector(`input[value="${params.get("service")}"]`);
      if (box) box.checked = true;
    }
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const d = new FormData(form);
      const services = d.getAll("services").filter(Boolean).join(", ") || "Not specified";
      // The home page form is shorter, so only include the fields this form has
      const lines = [["Name", "name"], ["Phone", "phone"], ["Email", "email"], ["Business", "business"], ["Budget", "budget"]]
        .filter(([, key]) => d.has(key))
        .map(([label, key]) => `${label}: ${d.get(key) || "-"}`);
      const msg = `New enquiry from website\n\n${lines.join("\n")}\nServices: ${services}\n\n${d.get("message") || ""}`;
      window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
      // Email copy of the enquiry (FormSubmit)
      d.delete("services");
      d.append("services", services);
      d.append("_subject", `New website enquiry from ${d.get("name")}`);
      d.append("_template", "table");
      fetch(`https://formsubmit.co/ajax/${SITE.email}`, { method: "POST", headers: { Accept: "application/json" }, body: d, keepalive: true })
        .catch((err) => console.error("Enquiry email failed", err));
      form.closest(".form").classList.add("sent");
    });
  }
}

// Old /services#name links -> the service's own page
if (document.body.dataset.page === "services" && !document.body.dataset.service && SERVICES.some((s) => `#${s.id}` === location.hash)) {
  location.replace(`/${location.hash.slice(1)}`);
}

renderHeader();
renderFooter();
fillIcons();
initInteractions();
