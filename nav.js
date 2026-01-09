// nav.js
// Builds the top navigation from window.ROUTES (defined in routes.js).

const links = (window.ROUTES && Array.isArray(window.ROUTES) && window.ROUTES.length)
  ? window.ROUTES
  : [
      { name: "Home", href: "index.html" },
      { name: "Builds", href: "builds.html" },
      { name: "Ideas", href: "ideas.html" },
    ];

const nav = document.querySelector(".nav");
if (!nav) console.warn("Missing .nav element in HTML");

// текущият файл (пример: index.html / builds.html)
const current = (location.pathname.split("/").pop() || "index.html").toLowerCase();

if (nav) {
  nav.innerHTML = links
    .map((l) => {
      const href = String(l.href || "");
      const isActive = current === href.toLowerCase();
      return `
        <a class="nav-link ${isActive ? "active" : ""}" href="./${href}">${l.name}</a>
      `;
    })
    .join("");
}
