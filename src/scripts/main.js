import {
  education,
  enContent,
  experiences,
  faqs,
  heroBadges,
  languages,
  navItems,
  portfolioItems,
  profile,
  services,
  skillGroups,
  testimonials
} from "../content/profile.js";

const app = document.querySelector("#app");
const whatsappMessage = encodeURIComponent("Bonjour Nombana, je souhaite vous contacter pour un service linguistique.");
const whatsappBaseUrl = `https://api.whatsapp.com/send?phone=${profile.internationalPhone.replace("+", "")}`;
const whatsappUrl = `${whatsappBaseUrl}&text=${whatsappMessage}`;
const mailSubjectText = "Demande depuis le site portfolio";
const mailSubject = encodeURIComponent(mailSubjectText);
const gmailComposeBaseUrl = "https://mail.google.com/mail/?view=cm&fs=1";

const frContent = {
  navItems,
  heroBadges,
  hero: {
    eyebrow: "Antsirabe, Madagascar · English tutor Madagascar",
    title: "Professeure d’anglais, traductrice et interprète pour apprendre, comprendre et communiquer sans frontières.",
    lead: "J’accompagne étudiants, professionnels, organisations et particuliers avec des cours d’anglais personnalisés, des traductions précises et une interprétation claire pour faciliter les échanges entre cultures.",
    primaryCta: "Réserver un cours",
    secondaryCta: "Demander une traduction",
    portfolioCta: "Voir le portfolio"
  },
  about: {
    kicker: "À propos",
    title: "Une professionnelle des langues qui crée des ponts entre les personnes, les cultures et les opportunités.",
    intro: "Je m’appelle Nombana, passionnée par les langues, la pédagogie et la communication interculturelle. Mon objectif est simple : aider chaque apprenant ou client à s’exprimer avec confiance, que ce soit dans un cours d’anglais, une traduction professionnelle ou une situation d’interprétation en direct.",
    legalName: "Nom officiel / état civil",
    profileTitle: "Profil professionnel",
    profileText: "Professeure d’anglais passionnée et expérimentée, spécialisée dans l’enseignement en ligne et le coaching aux examens internationaux comme le TOEFL, l’IELTS et le TOEIC. Forte d’une expérience auprès de plus de 100 étudiants, j’adapte mes méthodes à chaque apprenant pour obtenir une progression concrète, dans une pédagogie active, ludique et interactive."
  },
  services,
  cv: {
    kicker: "CV",
    title: "Parcours, formation et compétences.",
    text: "Une lecture claire du profil professionnel, avec téléchargement du CV PDF fourni.",
    download: "Télécharger le CV PDF",
    print: "Imprimer la section CV",
    officialName: "Nom officiel",
    email: "Email",
    phone: "Téléphone",
    location: "Lieu",
    languages: "Langues"
  },
  experiences,
  education,
  languages,
  skillGroups,
  portfolio: {
    kicker: "Portfolio",
    title: "Exemples de travaux et services réalisés.",
    text: "Trois exemples complets issus du portfolio fourni, avec texte original et traduction, plus un aperçu clair des services d’interprétation et d’enseignement.",
    all: "Tous",
    fullWork: "Voir l’exemple complet"
  },
  portfolioItems,
  testimonials: {
    kicker: "Témoignages",
    title: "Des retours humains, sobres et crédibles.",
    text: "À confirmer avec la cliente avant publication définitive."
  },
  testimonialItems: testimonials,
  faq: {
    kicker: "FAQ",
    title: "Réponses rapides avant de prendre contact."
  },
  faqs,
  contact: {
    kicker: "Contact",
    title: "Prête à vous accompagner dans votre prochain objectif linguistique.",
    text: "Que vous souhaitiez progresser en anglais, préparer un examen, traduire un document ou faciliter une communication multilingue, envoyez un message pour discuter de votre besoin.",
    email: "Email",
    phone: "Téléphone",
    whatsapp: "WhatsApp",
    nameLabel: "Nom",
    emailLabel: "Email",
    phoneLabel: "Téléphone / WhatsApp",
    requestType: "Type de demande",
    options: ["Cours d’anglais", "TOEFL / IELTS / TOEIC", "Traduction", "Interprétation", "Autre"],
    message: "Message",
    submit: "Ouvrir Gmail",
    submitWhatsapp: "Préparer WhatsApp",
    formNote: "Le bouton Gmail ouvre un brouillon prérempli dans votre navigateur. Aucun message n’est envoyé avant votre validation."
  },
  footerTitle: profile.tagline
};

const contentByLang = { fr: frContent, en: enContent };
let currentLang = localStorage.getItem("site-lang") === "en" ? "en" : "fr";

function list(items, className = "") {
  return `<ul class="${className}">${items.map((item) => `<li>${item}</li>`).join("")}</ul>`;
}

function sectionHeading(kicker, title, text = "") {
  return `
    <div class="section-heading">
      <p class="kicker">${kicker}</p>
      <h2>${title}</h2>
      ${text ? `<p>${text}</p>` : ""}
    </div>
  `;
}

function contactLinks(t, extraClass = "") {
  return `
    <div class="quick-actions ${extraClass}">
      <a class="button button-primary" href="mailto:${profile.email}?subject=${mailSubject}">${t.contact.email}</a>
      <a class="button button-outline" href="tel:${profile.internationalPhone}">${t.contact.phone}</a>
      <a class="button button-whatsapp" href="${whatsappUrl}">${t.contact.whatsapp}</a>
    </div>
  `;
}

function renderHeader(t) {
  return `
    <header class="site-header">
      <a class="brand" href="#accueil" aria-label="Retour à l’accueil">
        <span class="brand-mark">NA</span>
        <span><strong>${profile.publicName}</strong><small>${t.footerTitle}</small></span>
      </a>
      <div class="header-actions">
        <button class="lang-toggle" type="button" data-lang-toggle aria-label="Changer la langue">${currentLang === "fr" ? "EN" : "FR"}</button>
        <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav">
          <span></span><span></span><span></span>
          <span class="sr-only">Ouvrir le menu</span>
        </button>
      </div>
      <nav id="site-nav" class="site-nav" aria-label="Navigation principale">
        ${t.navItems.map(([label, href]) => `<a href="${href}">${label}</a>`).join("")}
      </nav>
    </header>
  `;
}

function renderHero(t) {
  return `
    <section id="accueil" class="hero">
      <div class="hero-copy">
        <p class="eyebrow">${t.hero.eyebrow}</p>
        <h1>${t.hero.title}</h1>
        <p class="hero-lead">${t.hero.lead}</p>
        <div class="hero-ctas">
          <a class="button button-primary" href="#contact">${t.hero.primaryCta}</a>
          <a class="button button-outline" href="#contact">${t.hero.secondaryCta}</a>
          <a class="button button-text" href="#portfolio">${t.hero.portfolioCta}</a>
        </div>
        <div class="badges" aria-label="Spécialités">
          ${t.heroBadges.map((badge) => `<span>${badge}</span>`).join("")}
        </div>
      </div>
      <figure class="hero-portrait">
        <span class="abstract-shape shape-cyan" aria-hidden="true"></span>
        <span class="abstract-shape shape-gold" aria-hidden="true"></span>
        <div class="portrait-frame">
          <img src="${profile.portrait}" alt="${profile.alt}" width="1890" height="1890" fetchpriority="high" decoding="async" />
        </div>
        <figcaption>
          <strong>${profile.publicName}</strong>
          <span>${profile.title}</span>
        </figcaption>
      </figure>
    </section>
  `;
}

function renderAbout(t) {
  return `
    <section id="apropos" class="section about">
      ${sectionHeading(t.about.kicker, t.about.title)}
      <div class="about-grid">
        <div class="about-card">
          <p>${t.about.intro}</p>
          <p>${t.about.legalName} : <strong>${profile.fullName}</strong>.</p>
        </div>
        <div class="about-photo-panel">
          <img src="${profile.portraitWarm}" alt="${profile.alt}" loading="lazy" width="1000" height="1000" />
        </div>
        <div class="about-card highlight">
          <h3>${t.about.profileTitle}</h3>
          <p>${t.about.profileText}</p>
        </div>
      </div>
    </section>
  `;
}

function renderServices(t) {
  return `
    <section id="services" class="section">
      ${sectionHeading(currentLang === "fr" ? "Services" : "Services", currentLang === "fr" ? "Cours, traduction et interprétation avec clarté et confiance." : "Lessons, translation and interpretation with clarity and confidence.", currentLang === "fr" ? "Des offres lisibles pour étudiants, parents, professionnels, entreprises et organisations." : "Clear offers for students, parents, professionals, companies and organizations.")}
      <div class="service-grid">
        ${t.services
          .map(
            (service) => `
          <article class="card service-card">
            <h3>${service.title}</h3>
            <p>${service.description}</p>
            ${list(service.points, "check-list")}
            <a class="card-link" href="${service.href}">${service.cta}</a>
          </article>`
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderCv(t) {
  return `
    <section id="cv" class="section cv-section">
      ${sectionHeading(t.cv.kicker, t.cv.title, t.cv.text)}
      <div class="cv-actions">
        <a class="button button-primary" href="${profile.cvUrl}" download>${t.cv.download}</a>
        <button class="button button-outline" type="button" data-print-cv>${t.cv.print}</button>
      </div>
      <div class="cv-print-area">
        <div class="cv-id">
          <div>
            <h3>${profile.publicName}</h3>
            <p>${profile.title}</p>
            <p>${t.cv.officialName} : ${profile.fullName}</p>
          </div>
          <div>
            <p><strong>${t.cv.email} :</strong> <a href="mailto:${profile.email}">${profile.email}</a></p>
            <p><strong>${t.cv.phone} :</strong> <a href="tel:${profile.internationalPhone}">${profile.phone}</a></p>
            <p><strong>${t.cv.location} :</strong> ${profile.location}</p>
          </div>
        </div>
        <div class="timeline">
          ${t.experiences
            .map(
              (item) => `
            <article class="timeline-item">
              <span>${item.period}</span>
              <div>
                <h3>${item.role}</h3>
                <p>${item.organization}</p>
                ${list(item.missions)}
              </div>
            </article>`
            )
            .join("")}
        </div>
        <div class="education-grid">
          ${t.education
            .map(
              (item) => `
            <article class="card compact-card">
              <span>${item.period}</span>
              <h3>${item.title}</h3>
              <p><strong>${item.organization}</strong></p>
              <p>${item.description}</p>
            </article>`
            )
            .join("")}
        </div>
        <div class="skills-layout">
          <div class="language-card">
            <h3>${t.cv.languages}</h3>
            ${t.languages.map(([name, level]) => `<p><strong>${name}</strong><span>${level}</span></p>`).join("")}
          </div>
          ${t.skillGroups
            .map(
              ([group, skills]) => `
            <div class="skill-group">
              <h3>${group}</h3>
              <div class="skill-badges">${skills.map((skill) => `<span>${skill}</span>`).join("")}</div>
            </div>`
            )
            .join("")}
        </div>
      </div>
    </section>
  `;
}

function renderPortfolio(t) {
  const categories = [t.portfolio.all, ...new Set(t.portfolioItems.map((item) => item.category))];
  return `
    <section id="portfolio" class="section portfolio-section">
      ${sectionHeading(t.portfolio.kicker, t.portfolio.title, t.portfolio.text)}
      <div class="filters" role="list" aria-label="Filtrer le portfolio">
        ${categories.map((category, index) => `<button type="button" class="${index === 0 ? "is-active" : ""}" data-filter="${category}">${category}</button>`).join("")}
      </div>
      <div class="portfolio-grid">
        ${t.portfolioItems
          .map(
            (item) => `
          <article class="card portfolio-card ${item.work ? "has-work" : ""}" data-category="${item.category}">
            <span>${item.category}</span>
            <h3>${item.title}</h3>
            <p><strong>${item.type}</strong></p>
            <p>${item.context}</p>
            <p>${item.summary}</p>
            ${
              item.work
                ? `<details class="portfolio-work-details">
                    <summary>${t.portfolio.fullWork}</summary>
                    <div class="portfolio-work">
                      <div>
                        <h4>${item.work.sourceLabel}</h4>
                        <p>${item.work.sourceText}</p>
                      </div>
                      <div>
                        <h4>${item.work.targetLabel}</h4>
                        <p>${item.work.targetText}</p>
                      </div>
                    </div>
                  </details>`
                : ""
            }
          </article>`
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderTestimonials(t) {
  return `
    <section id="temoignages" class="section testimonials">
      ${sectionHeading(t.testimonials.kicker, t.testimonials.title, t.testimonials.text)}
      <div class="testimonial-grid">
        ${t.testimonialItems
          .map(
            (item) => `
          <article class="card testimonial-card">
            <blockquote>“${item.quote}”</blockquote>
            <p><strong>${item.name}</strong></p>
            <p>${item.title}</p>
            <small>${item.note}</small>
          </article>`
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderFaq(t) {
  return `
    <section class="section faq-section">
      ${sectionHeading(t.faq.kicker, t.faq.title)}
      <div class="faq-list">
        ${t.faqs
          .map(
            ([question, answer]) => `
          <details class="faq-item">
            <summary>${question}</summary>
            <p>${answer}</p>
          </details>`
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderContact(t) {
  return `
    <section id="contact" class="section contact-section">
      <div class="contact-panel">
        <div>
          <p class="kicker">${t.contact.kicker}</p>
          <h2>${t.contact.title}</h2>
          <p>${t.contact.text}</p>
          ${contactLinks(t, "contact-buttons")}
        </div>
        <form class="contact-form" data-contact-form>
          <label>${t.contact.nameLabel}<input name="Nom" autocomplete="name" required /></label>
          <label>${t.contact.emailLabel}<input name="Email" type="email" autocomplete="email" required /></label>
          <label>${t.contact.phoneLabel}<input name="Telephone" autocomplete="tel" /></label>
          <label>${t.contact.requestType}
            <select name="Type de demande">
              ${t.contact.options.map((option) => `<option>${option}</option>`).join("")}
            </select>
          </label>
          <label>${t.contact.message}<textarea name="Message" rows="5" required></textarea></label>
          <p class="form-note">${t.contact.formNote}</p>
          <div class="form-actions">
            <button class="button button-primary" type="submit">${t.contact.submit}</button>
            <button class="button button-whatsapp" type="button" data-send-whatsapp>${t.contact.submitWhatsapp}</button>
          </div>
        </form>
      </div>
    </section>
  `;
}

function renderFooter(t) {
  return `
    <footer class="site-footer">
      <p><strong>${profile.publicName}</strong> · ${profile.title}</p>
      <p>${profile.location} · <a href="mailto:${profile.email}">${profile.email}</a> · <a href="tel:${profile.internationalPhone}">${profile.phone}</a></p>
    </footer>
    <a class="floating-whatsapp" href="${whatsappUrl}" aria-label="Contacter Nombana Andria sur WhatsApp">${t.contact.whatsapp}</a>
  `;
}

function buildContactMessage(form) {
  const data = new FormData(form);
  return [
    `Nom: ${data.get("Nom") || ""}`,
    `Email: ${data.get("Email") || ""}`,
    `Téléphone / WhatsApp: ${data.get("Telephone") || ""}`,
    `Type de demande: ${data.get("Type de demande") || ""}`,
    "",
    "Message:",
    `${data.get("Message") || ""}`
  ].join("\n");
}

function openPreparedEmail(form) {
  const fields = new URLSearchParams({
    to: profile.email,
    su: mailSubjectText,
    body: buildContactMessage(form)
  });
  window.location.href = `${gmailComposeBaseUrl}&${fields.toString()}`;
}

function openPreparedWhatsapp(form) {
  const text = encodeURIComponent(`Bonjour Nombana,\n\n${buildContactMessage(form)}`);
  window.location.href = `${whatsappBaseUrl}&text=${text}`;
}

function renderJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        name: profile.publicName,
        alternateName: profile.fullName,
        jobTitle: "Professeure d’anglais, traductrice et interprète",
        description: "Cours d’anglais personnalisés, coaching TOEFL IELTS TOEIC, traduction anglais français et interprétation à Antsirabe et en ligne.",
        email: profile.email,
        telephone: profile.internationalPhone,
        address: { "@type": "PostalAddress", addressLocality: "Antsirabe", addressCountry: "MG" },
        knowsLanguage: ["Malagasy", "Français", "Anglais"],
        knowsAbout: ["Cours d’anglais", "TOEFL", "IELTS", "TOEIC", "Traduction EN FR", "Interprétation"],
        image: profile.portrait
      },
      {
        "@type": "ProfessionalService",
        name: `${profile.publicName} - Services linguistiques`,
        areaServed: "Madagascar",
        email: profile.email,
        telephone: profile.internationalPhone,
        serviceType: ["Cours d’anglais en ligne", "Traduction anglais français", "Interprétation anglais français", "Préparation TOEFL IELTS TOEIC"]
      },
      {
        "@type": "WebSite",
        name: `Portfolio de ${profile.publicName}`,
        inLanguage: ["fr-FR", "en"]
      }
    ]
  };
  return `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`;
}

function bindInteractions(t) {
  document.querySelector("[data-lang-toggle]").addEventListener("click", () => {
    currentLang = currentLang === "fr" ? "en" : "fr";
    localStorage.setItem("site-lang", currentLang);
    render();
  });

  document.querySelector(".menu-toggle").addEventListener("click", (event) => {
    const button = event.currentTarget;
    const isOpen = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!isOpen));
    document.querySelector(".site-nav").classList.toggle("is-open", !isOpen);
  });

  document.querySelectorAll(".site-nav a").forEach((link) => {
    link.addEventListener("click", () => {
      document.querySelector(".menu-toggle").setAttribute("aria-expanded", "false");
      document.querySelector(".site-nav").classList.remove("is-open");
    });
  });

  document.querySelectorAll("[data-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      const category = button.dataset.filter;
      document.querySelectorAll("[data-filter]").forEach((item) => item.classList.toggle("is-active", item === button));
      document.querySelectorAll(".portfolio-card").forEach((card) => {
        card.hidden = category !== t.portfolio.all && card.dataset.category !== category;
      });
    });
  });

  document.querySelector("[data-print-cv]").addEventListener("click", () => window.print());

  const contactForm = document.querySelector("[data-contact-form]");
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    openPreparedEmail(contactForm);
  });

  document.querySelector("[data-send-whatsapp]").addEventListener("click", () => {
    if (contactForm.reportValidity()) {
      openPreparedWhatsapp(contactForm);
    }
  });
}

function render() {
  const t = contentByLang[currentLang];
  document.documentElement.lang = currentLang;
  app.innerHTML = `
    ${renderHeader(t)}
    <main id="main">
      ${renderHero(t)}
      ${renderAbout(t)}
      ${renderServices(t)}
      ${renderCv(t)}
      ${renderPortfolio(t)}
      ${renderTestimonials(t)}
      ${renderFaq(t)}
      ${renderContact(t)}
    </main>
    ${renderFooter(t)}
    ${renderJsonLd()}
  `;
  bindInteractions(t);
}

render();
