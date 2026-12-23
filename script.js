/* OnGround India - lightweight navigation interactions */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (event) {
    const href = this.getAttribute("href");
    if (!href || href === "#") return;
    const target = document.querySelector(href);
    if (target) { event.preventDefault(); target.scrollIntoView({ behavior: "smooth", block: "start" }); }
  });
});

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
if (menuToggle && navLinks) {
  const closeMenu = () => { navLinks.classList.remove("active"); menuToggle.setAttribute("aria-expanded", "false"); };
  const toggleMenu = () => { const open = navLinks.classList.toggle("active"); menuToggle.setAttribute("aria-expanded", String(open)); };
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.addEventListener("click", toggleMenu);
  menuToggle.addEventListener("keydown", event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); toggleMenu(); } });
  document.querySelectorAll(".nav-links a").forEach(link => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", event => { if (event.key === "Escape") closeMenu(); });
}
