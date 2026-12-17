// Electrical Engineering Society - script.js
// Features: (1) mobile navigation toggle, (2) dynamic footer year,
// (3) dynamic welcome greeting, (4) scroll reveal animations,
// (5) animated stat counters, (6) sticky header shadow + back to top,
// (7) form validation + confirmation message (no backend / no data stored).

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

  // Sticky header shadow once the page is scrolled
  var header = document.querySelector(".site-header");
  var backToTop = document.createElement("button");
  backToTop.id = "back-to-top";
  backToTop.type = "button";
  backToTop.setAttribute("aria-label", "Back to top");
  backToTop.textContent = "↑";
  document.body.appendChild(backToTop);
  backToTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  window.addEventListener("scroll", function () {
    var y = window.scrollY || window.pageYOffset;
    if (header) { header.classList.toggle("scrolled", y > 10); }
    backToTop.classList.toggle("show", y > 500);
  }, { passive: true });

  // Animated stat counters: count up when they scroll into view
  function animateCount(el) {
    var target = parseInt(el.getAttribute("data-count"), 10) || 0;
    var duration = 1100;
    var start = null;
    function step(timestamp) {
      if (!start) { start = timestamp; }
      var progress = Math.min((timestamp - start) / duration, 1);
      el.textContent = Math.round(target * progress);
      if (progress < 1) { window.requestAnimationFrame(step); }
    }
    window.requestAnimationFrame(step);
  }

  // Scroll reveal: fade elements in as they enter the viewport
  var revealEls = document.querySelectorAll(".reveal");
  var counters = document.querySelectorAll(".stat-num[data-count]");
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { observer.observe(el); });

    var counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) { counterObserver.observe(el); });
  } else {
    // Fallback for very old browsers: show everything immediately
    revealEls.forEach(function (el) { el.classList.add("visible"); });
    counters.forEach(function (el) { el.textContent = el.getAttribute("data-count"); });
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
      nameError.textContent = "Please enter your full name (at least 3 characters)."; valid = false;
    }
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value.trim())) {
      emailError.textContent = "Please enter a valid email address, e.g. name@example.com."; valid = false;
    }
    if (!interest.value) {
      interestError.textContent = "Please choose an area of interest."; valid = false;
    }
    if (!valid) { return; }

    success.textContent = "Thank you, " + name.value.trim() + "! Your form has been received (demo only, no data was sent or stored). We would contact you at " + email.value.trim() + ".";
    success.classList.remove("hidden");
    form.reset();
  });
});
