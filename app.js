const studioEmail = "blackunicornstudios01@gmail.com";

const projects = [];

const releaseGrid = document.querySelector("#release-grid");
if (releaseGrid) {
  releaseGrid.innerHTML = projects.length ? projects.map((project) => {
    const links = [
      project.playStore ? `<a class="store-link" href="${escapeAttribute(project.playStore)}" target="_blank" rel="noopener noreferrer">Google Play ↗</a>` : "",
      project.appStore ? `<a class="store-link" href="${escapeAttribute(project.appStore)}" target="_blank" rel="noopener noreferrer">App Store ↗</a>` : ""
    ].filter(Boolean).join("");
    return `<article class="release-card" style="--card-accent:${escapeAttribute(project.accent)}">
      <div class="card-top"><span class="card-status">${escapeHTML(project.status)}</span><span class="card-kind">${escapeHTML(project.type)}</span></div>
      <div class="card-art" aria-hidden="true"><span class="card-glyph">${escapeHTML(project.symbol)}</span></div>
      <div><h3>${escapeHTML(project.title)}</h3><p>${escapeHTML(project.description)}</p></div>
      <div class="card-bottom"><span class="card-kind">BLACK UNICORN STUDIOS</span><div class="card-links">${links}</div></div>
    </article>`;
  }).join("") : `<div class="release-empty"><span class="empty-orbit" aria-hidden="true">✳</span><div><span class="card-status">THE LINEUP</span><h3>New worlds, coming soon.</h3><p>Studio releases will appear here when they’re ready.</p></div></div>`;
}

const emailLink = document.querySelector("#contact-email");
if (emailLink) {
  emailLink.href = `mailto:${studioEmail}`;
  emailLink.firstChild.textContent = studioEmail + " ";
}
const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-nav");
if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    navigation.classList.toggle("is-open", !isOpen);
  });
  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      navigation.classList.remove("is-open");
    }
  });
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
}
function escapeAttribute(value) { return escapeHTML(value); }
