// Electrical Engineering Society - script.js
// Features: mobile navigation, dynamic footer year and greeting, scroll
// reveal, sticky header, category filters, event preselection, and demo
// form validation. The form has no backend and stores no data.

document.addEventListener("DOMContentLoaded", function () {
  var yearEl = document.getElementById("current-year");
  if (yearEl) { yearEl.textContent = new Date().getFullYear(); }

  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (event) {
      if (event.target.tagName === "A") {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  var welcome = document.getElementById("dynamic-welcome");
  if (welcome) {
    var hour = new Date().getHours();
    var greeting = hour < 12 ? "Good morning" : (hour < 18 ? "Good afternoon" : "Good evening");
    welcome.textContent = greeting + ", welcome to the Electrical Engineering Society website.";
  }

  var header = document.querySelector(".site-header");
  var backToTop = document.createElement("button");
  backToTop.id = "back-to-top";
  backToTop.type = "button";
  backToTop.setAttribute("aria-label", "Back to top");
  backToTop.textContent = "\u2191";
  document.body.appendChild(backToTop);
  backToTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  window.addEventListener("scroll", function () {
    var y = window.scrollY || window.pageYOffset;
    if (header) { header.classList.toggle("scrolled", y > 10); }
    backToTop.classList.toggle("show", y > 500);
  }, { passive: true });

  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    revealEls.forEach(function (el) { observer.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  // Category filters used on Events and Projects pages.
  document.querySelectorAll("[data-filter-group]").forEach(function (group) {
    var buttons = group.querySelectorAll("[data-filter]");
    var targetName = group.getAttribute("data-filter-group");
    var items = document.querySelectorAll("[data-filter-item=\"" + targetName + "\"]");
    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        buttons.forEach(function (btn) {
          btn.classList.remove("active");
          btn.setAttribute("aria-pressed", "false");
        });
        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");
        var filter = button.getAttribute("data-filter");
        items.forEach(function (item) {
          var categories = (item.getAttribute("data-category") || "").split(" ");
          var show = filter === "all" || categories.indexOf(filter) !== -1;
          item.classList.toggle("is-hidden", !show);
        });
      });
    });
  });

  // Demo join/contact form validation.
  var form = document.getElementById("join-form");
  if (!form) { return; }

  // Register Interest links can preselect an event through ?event=Name.
  var params = new URLSearchParams(window.location.search);
  var selectedEvent = params.get("event");
  var message = document.getElementById("message");
  var interest = document.getElementById("interest");
  if (selectedEvent && message && !message.value) {
    message.value = "I am interested in: " + selectedEvent;
  }
  if (selectedEvent && interest) {
    var lower = selectedEvent.toLowerCase();
    if (lower.indexOf("arduino") !== -1) { interest.value = "arduino"; }
    else if (lower.indexOf("pcb") !== -1) { interest.value = "pcb-design"; }
    else if (lower.indexOf("circuit") !== -1) { interest.value = "electronics"; }
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var name = document.getElementById("fullName");
    var email = document.getElementById("email");
    var phone = document.getElementById("phone");
    var nameError = document.getElementById("name-error");
    var emailError = document.getElementById("email-error");
    var phoneError = document.getElementById("phone-error");
    var interestError = document.getElementById("interest-error");
    var success = document.getElementById("form-success");
    var submit = form.querySelector("button[type=\"submit\"]");
    var valid = true;
    var firstInvalid = null;

    [nameError, emailError, phoneError, interestError].forEach(function (el) {
      if (el) { el.textContent = ""; }
    });
    success.classList.add("hidden");
    success.textContent = "";

    if (!name.value.trim() || name.value.trim().length < 3) {
      nameError.textContent = "Please enter your full name (at least 3 characters).";
      valid = false; firstInvalid = name;
    }
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value.trim())) {
      emailError.textContent = "Please enter a valid email address, e.g. name@example.com.";
      valid = false; firstInvalid = firstInvalid || email;
    }
    if (phone && phone.value.trim()) {
      var digits = phone.value.replace(/\D/g, "");
      if (digits.length < 10 || digits.length > 15) {
        phoneError.textContent = "Please enter a valid phone number, or leave this field empty.";
        valid = false; firstInvalid = firstInvalid || phone;
      }
    }
    if (!interest.value) {
      interestError.textContent = "Please choose an area of interest.";
      valid = false; firstInvalid = firstInvalid || interest;
    }
    if (!valid) {
      if (firstInvalid) { firstInvalid.focus(); }
      return;
    }

    var originalText = submit.textContent;
    submit.disabled = true;
    submit.textContent = "Checking your details...";
    window.setTimeout(function () {
      success.textContent = "Thank you, " + name.value.trim() + ". Your details passed validation. This is a demo form only, so nothing was sent or stored. A real backend endpoint is required for actual submissions.";
      success.classList.remove("hidden");
      submit.disabled = false;
      submit.textContent = originalText;
      form.reset();
    }, 650);
  });
});
