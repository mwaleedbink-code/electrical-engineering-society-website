// Electrical Engineering Society - script.js
// Mobile navigation, dynamic footer year and greeting, scroll reveal,
// sticky header, category filters with result announcements, event
// preselection, and join/contact form validation. The form has no
// backend: on submit it opens the visitor's email app with the entered
// details prefilled, addressed to the society email.

document.addEventListener("DOMContentLoaded", function () {
  var yearEl = document.getElementById("current-year");
  if (yearEl) { yearEl.textContent = new Date().getFullYear(); }

  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    var closeNav = function (returnFocus) {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      if (returnFocus) { toggle.focus(); }
    };
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) {
        var firstLink = nav.querySelector("a");
        if (firstLink) { firstLink.focus(); }
      }
    });
    nav.addEventListener("click", function (event) {
      if (event.target.tagName === "A") { closeNav(false); }
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("open")) {
        closeNav(true);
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
    var status = document.querySelector("[data-filter-status=\"" + targetName + "\"]");
    var noun = targetName === "events" ? "events" : "project categories";
    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        buttons.forEach(function (btn) {
          btn.classList.remove("active");
          btn.setAttribute("aria-pressed", "false");
        });
        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");
        var filter = button.getAttribute("data-filter");
        var shown = 0;
        items.forEach(function (item) {
          var categories = (item.getAttribute("data-category") || "").split(" ");
          var show = filter === "all" || categories.indexOf(filter) !== -1;
          item.classList.toggle("is-hidden", !show);
          if (show) { shown += 1; }
        });
        if (status) {
          status.textContent = filter === "all"
            ? "Showing all " + shown + " " + noun + "."
            : "Showing " + shown + " of " + items.length + " " + noun +
              " in " + button.textContent.trim() + ".";
        }
      });
    });
  });

  // Join/contact form validation and email submission.
  var form = document.getElementById("join-form");
  if (!form) { return; }

  // Register Interest links can preselect an event through ?event=Name.
  // This runs once on page load, before the visitor interacts, and it
  // never overwrites a value that is already present (for example one
  // restored by the browser or chosen by the visitor).
  var params = new URLSearchParams(window.location.search);
  var selectedEvent = params.get("event");
  var message = document.getElementById("message");
  var interest = document.getElementById("interest");
  if (selectedEvent && message && !message.value) {
    message.value = "I am interested in: " + selectedEvent;
  }
  if (selectedEvent && interest && !interest.value) {
    var lower = selectedEvent.toLowerCase();
    if (lower.indexOf("arduino") !== -1) { interest.value = "arduino"; }
    else if (lower.indexOf("pcb") !== -1) { interest.value = "pcb-design"; }
    else if (lower.indexOf("circuit") !== -1) { interest.value = "electronics"; }
  }

  var fields = [
    { input: document.getElementById("fullName"), error: document.getElementById("name-error") },
    { input: document.getElementById("email"), error: document.getElementById("email-error") },
    { input: document.getElementById("phone"), error: document.getElementById("phone-error") },
    { input: interest, error: document.getElementById("interest-error") }
  ];
  fields.forEach(function (field) {
    if (!field.input) { return; }
    var clearError = function () {
      field.input.removeAttribute("aria-invalid");
      if (field.error) { field.error.textContent = ""; }
    };
    field.input.addEventListener("input", clearError);
    field.input.addEventListener("change", clearError);
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var name = fields[0].input;
    var email = fields[1].input;
    var phone = fields[2].input;
    var success = document.getElementById("form-success");
    var valid = true;
    var firstInvalid = null;

    var setError = function (field, text) {
      if (field.error) { field.error.textContent = text; }
      field.input.setAttribute("aria-invalid", "true");
      valid = false;
      if (!firstInvalid) { firstInvalid = field.input; }
    };
    fields.forEach(function (field) {
      if (field.error) { field.error.textContent = ""; }
      if (field.input) { field.input.removeAttribute("aria-invalid"); }
    });
    success.textContent = "";

    if (!name.value.trim() || name.value.trim().length < 3) {
      setError(fields[0], "Please enter your full name (at least 3 characters).");
    }
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value.trim())) {
      setError(fields[1], "Please enter a valid email address, e.g. name@example.com.");
    }
    if (phone && phone.value.trim()) {
      var digits = phone.value.replace(/\D/g, "");
      if (digits.length < 10 || digits.length > 15) {
        setError(fields[2], "Please enter a valid phone number, or leave this field empty.");
      }
    }
    if (!interest.value) {
      setError(fields[3], "Please choose an area of interest.");
    }
    if (!valid) {
      if (firstInvalid) { firstInvalid.focus(); }
      return;
    }

    var interestText = interest.options[interest.selectedIndex].text;
    var yearInput = form.querySelector("input[name=\"year\"]:checked");
    var topics = [];
    form.querySelectorAll("input[name=\"topics\"]:checked").forEach(function (box) {
      topics.push(box.parentNode.textContent.trim());
    });
    var lines = [
      "Full Name: " + name.value.trim(),
      "Email Address: " + email.value.trim(),
      "Phone Number: " + (phone.value.trim() || "Not provided"),
      "Area of Interest: " + interestText,
      "Year of Study: " + (yearInput ? yearInput.value : "Not provided"),
      "Interested Activities: " + (topics.length ? topics.join(", ") : "None selected"),
      "",
      "Message:",
      message.value.trim() || "(no message)"
    ];
    var subject = "Join / Contact Form - " + name.value.trim();
    var mailto = "mailto:mwaleedbink@gmail.com" +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(lines.join("\n"));

    success.textContent = "Thank you, " + name.value.trim() +
      ". Your email app should now open with your details filled in. " +
      "Please press Send in your email app to complete your submission. " +
      "Your details stay in the form above if you need to check them.";
    window.location.href = mailto;
  });
});
