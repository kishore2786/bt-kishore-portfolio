// BT KISHORE portfolio interactions and enquiry form.
// 1. Create a form at https://formspree.io/
// 2. Replace the value below with your real endpoint, e.g. https://formspree.io/f/abcdefgh
const FORMSPREE_ENDPOINT = "https://formspree.io/f/YOUR_FORM_ID";
const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");

menuToggle?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-link");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach((section) => observer.observe(section));
}

document.getElementById("year").textContent = new Date().getFullYear();

const contactForm = document.getElementById("contact-form");
const feedback = document.getElementById("form-feedback");
const submitButton = contactForm.querySelector("button[type='submit']");
const buttonLabel = submitButton.querySelector(".button-label");

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  feedback.className = "form-feedback";

  if (FORMSPREE_ENDPOINT === "YOUR_FORMSPREE_ENDPOINT") {
    feedback.textContent = "Form setup is almost complete. Add your Formspree endpoint in script.js to receive enquiries.";
    feedback.classList.add("error");
    return;
  }

  if (!contactForm.reportValidity()) return;
  const originalLabel = buttonLabel.textContent;
  submitButton.disabled = true;
  buttonLabel.textContent = "Sending...";
  feedback.textContent = "Sending your enquiry securely...";

  try {
    const response = await fetch(FORMSPREE_ENDPOINT, {
      method: "POST",
      body: new FormData(contactForm),
      headers: { Accept: "application/json" }
    });

    if (!response.ok) {
      const result = await response.json().catch(() => ({}));
      const message = result.errors?.map((item) => item.message).join(" ");
      throw new Error(message || "The enquiry could not be sent. Please try again.");
    }

    contactForm.reset();
    feedback.textContent = "Thank you! Your enquiry has been sent successfully. I’ll get back to you soon.";
    feedback.classList.add("success");
  } catch (error) {
    feedback.textContent = error.message || "Network error. Please check your connection and try again.";
    feedback.classList.add("error");
  } finally {
    submitButton.disabled = false;
    buttonLabel.textContent = originalLabel;
  }
});
