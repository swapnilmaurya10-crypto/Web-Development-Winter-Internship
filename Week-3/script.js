// Swapnil — Web Development Winter Internship (Week 3: Add JavaScript)

// 1. Dark / Light Mode Toggle
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = themeToggle.querySelector(".theme-icon");
const themeLabel = themeToggle.querySelector(".theme-label");

function applyTheme(isDark) {
  document.body.classList.toggle("dark-mode", isDark);
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeIcon.textContent = isDark ? "\u2600" : "\u263E";
  themeLabel.textContent = isDark ? "Light Mode" : "Dark Mode";
}

// Restore saved theme preference on page load
const savedTheme = localStorage.getItem("portfolio-theme");
applyTheme(savedTheme === "dark");

themeToggle.addEventListener("click", () => {
  const isDark = !document.body.classList.contains("dark-mode");
  applyTheme(isDark);
  localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
});

// 2. Contact Form Validation (Email & Required Fields)
const contactForm = document.getElementById("contact-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const nameError = document.getElementById("name-error");
const emailError = document.getElementById("email-error");
const messageError = document.getElementById("message-error");
const formStatus = document.getElementById("form-status");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function setFieldError(input, errorEl, message) {
  errorEl.textContent = message;
  input.classList.toggle("input-error", Boolean(message));
}

function validateForm() {
  let isValid = true;
  const nameVal = nameInput.value.trim();
  const emailVal = emailInput.value.trim();
  const messageVal = messageInput.value.trim();

  if (!nameVal) {
    setFieldError(nameInput, nameError, "Please enter your name.");
    isValid = false;
  } else {
    setFieldError(nameInput, nameError, "");
  }

  if (!emailVal) {
    setFieldError(emailInput, emailError, "Email address cannot be empty.");
    isValid = false;
  } else if (!emailPattern.test(emailVal)) {
    setFieldError(emailInput, emailError, "Please enter a valid email (e.g. name@example.com).");
    isValid = false;
  } else {
    setFieldError(emailInput, emailError, "");
  }

  if (!messageVal) {
    setFieldError(messageInput, messageError, "Please write a short message.");
    isValid = false;
  } else {
    setFieldError(messageInput, messageError, "");
  }

  return isValid;
}

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.className = "form-status";

  if (validateForm()) {
    formStatus.textContent = "Message validated successfully! Thank you for reaching out.";
    formStatus.classList.add("is-success");
    contactForm.reset();
  } else {
    formStatus.textContent = "Please fix the highlighted fields above.";
    formStatus.classList.add("is-error");
  }
});

// Clear field error smoothly as soon as the user starts typing again
[
  [nameInput, nameError],
  [emailInput, emailError],
  [messageInput, messageError],
].forEach(([input, err]) => {
  input.addEventListener("input", () => {
    setFieldError(input, err, "");
    formStatus.textContent = "";
  });
});

// 3. Back to Top Button (Appears on Scroll)
const backToTopBtn = document.getElementById("back-to-top");

function updateBackToTop() {
  if (window.scrollY > 250) {
    backToTopBtn.classList.add("show");
  } else {
    backToTopBtn.classList.remove("show");
  }
}

window.addEventListener("scroll", updateBackToTop);
updateBackToTop();

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
