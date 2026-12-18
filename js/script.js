// Electrical Engineering Society - script.js
// Features: (1) mobile navigation toggle, (2) dynamic footer year,
// (3) form validation + confirmation message (no backend / no data stored).

document.addEventListener("DOMContentLoaded", function () {
  // Dynamic content: current year in every page footer
  var yearEl = document.getElementById("current-year");
  if (yearEl) { yearEl.textContent = new Date().getFullYear(); }

  // Dynamic content: mobile navigation toggle
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () { nav.classList.toggle("open"); });
  }

  // Dynamic welcome message on the home page (if the element exists)
  var welcome = document.getElementById("dynamic-welcome");
  if (welcome) {
    var hour = new Date().getHours();
    var greeting = hour < 12 ? "Good morning" : (hour < 18 ? "Good afternoon" : "Good evening");
    welcome.textContent = greeting + ", welcome to the Electrical Engineering Society website.";
  }

  // Form validation + confirmation
  var form = document.getElementById("join-form");
  if (!form) { return; }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var name = document.getElementById("fullName");
    var email = document.getElementById("email");
    var interest = document.getElementById("interest");
    var nameError = document.getElementById("name-error");
    var emailError = document.getElementById("email-error");
    var interestError = document.getElementById("interest-error");
    var success = document.getElementById("form-success");
    var valid = true;

    nameError.textContent = ""; emailError.textContent = ""; interestError.textContent = "";
    success.classList.add("hidden"); success.textContent = "";

    if (!name.value.trim() || name.value.trim().length < 3) {
        nameError.textContent = "Full name is required. Please write your complete name (Waseem Khan)."; valid = false;
    }
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value.trim())) {
      emailError.textContent = "Please enter a valid email address, e.g. name@example.com."; valid = false;
    }
    var phone = document.getElementById("phone");
var phoneError = document.getElementById("phone-error");
phoneError.textContent = "";
if (phone.value.trim() && !/^[0-9+\- ]{10,15}$/.test(phone.value.trim())) {
  phoneError.textContent = "Please enter a valid phone number, e.g. 03xx-xxxxxxx.
"; valid = false;
}
    if (!interest.value) {
      interestError.textContent = "Please choose an area of interest."; valid = false;
    }
    if (!valid) { return; }

    success.textContent = "Thank you, " + name.value.trim() + "! Your form has been r
eceived successfully (demo only, no data was sent or stored). The society team wo
uld contact you at " + email.value.trim() + " with the next steps.";
    success.classList.remove("hidden");
    form.reset();
  });
});
