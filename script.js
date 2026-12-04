// Responsive navigation, footer year and accessible contact-form handoff.
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

// Replace this value with your real email before publishing.
// The contact form uses the visitor's default email application (no paid backend).
const contactEmail = "YOUR_EMAIL@example.com";
const contactForm = document.getElementById("contact-form");
const formNote = document.getElementById("form-note");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (contactEmail === "YOUR_EMAIL@example.com") {
    formNote.textContent = "Please add your real email address in script.js before using the contact form.";
    return;
  }

  const formData = new FormData(contactForm);
  const name = formData.get("name").trim();
  const sender = formData.get("email").trim();
  const message = formData.get("message").trim();
  const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${sender}\n\n${message}`);
  window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
});

// Project URLs are intentionally placeholders until the repositories are published.
document.querySelectorAll(".placeholder-link").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    link.innerHTML = 'Add your repository URL here <span>↗</span>';
  });
});
