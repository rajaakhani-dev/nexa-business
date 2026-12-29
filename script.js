// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.onclick = function () {
  navLinks.classList.toggle("active");
};

// Close menu after clicking a link
const links = document.querySelectorAll(".nav-links a");

links.forEach(function (link) {
  link.onclick = function () {
    navLinks.classList.remove("active");
  };
});

// Back to top button
const topBtn = document.getElementById("topBtn");

window.onscroll = function () {
  if (window.scrollY > 300) {
    topBtn.style.display = "block";
  } else {
    topBtn.style.display = "none";
  }
};

topBtn.onclick = function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
};

// Contact form
const form = document.getElementById("contactForm");

form.onsubmit = function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  const status = document.getElementById("formStatus");

  if (!name || !email || !message) {
    status.textContent = "Please fill all fields.";
    return;
  }

  // Replace with your real business email
  const businessEmail = "rajaakh865@gmail.com";

  const subject = encodeURIComponent("New Business Inquiry");
  const body = encodeURIComponent(
    "Name: " + name +
    "\nEmail: " + email +
    "\nMessage: " + message
  );

  window.location.href =
    "mailto:" + businessEmail +
    "?subject=" + subject + "&body=" + body;

  status.textContent = "Email app open karein aur message send karein.";
};