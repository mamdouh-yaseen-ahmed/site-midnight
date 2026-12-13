/* Mamdouh Yaseen Ahmed — midnight design behaviour.
   The Expertise bars read from SKILLS below; edit a pct there to change a bar. */
(function () {
  "use strict";

  var SKILLS = [
    { name: "Excel + Power Query", pct: 95 },
    { name: "Data Governance", pct: 90 },
    { name: "Data Quality & Reporting", pct: 90 },
    { name: "Power BI + DAX", pct: 85 },
    { name: "SQL Server", pct: 60 },
    { name: "Python", pct: 25 }
  ];

  function renderSkills() {
    var host = document.getElementById("skill-bars");
    if (!host) return;
    host.innerHTML = SKILLS.map(function (s) {
      var known = typeof s.pct === "number";
      var label = known ? s.pct + "%" : "—";
      return (
        '<div class="exp-item reveal">' +
          '<div class="exp-top"><span class="exp-name">' + s.name + '</span>' +
          '<span class="exp-level">' + label + "</span></div>" +
          '<div class="exp-track" role="img" aria-label="' + s.name + ": " + (known ? s.pct + " percent" : "value pending") + '">' +
            '<span class="exp-fill" style="width:' + (known ? s.pct : 0) + '%"></span>' +
          "</div>" +
        "</div>"
      );
    }).join("");
  }

  function initNav() {
    var bar = document.querySelector(".topbar");
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("nav");
    if (toggle && nav) {
      toggle.addEventListener("click", function () {
        var open = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
      nav.addEventListener("click", function (e) {
        if (e.target.tagName === "A") {
          nav.classList.remove("open");
          toggle.setAttribute("aria-expanded", "false");
        }
      });
    }
    var onScroll = function () {
      if (bar) bar.classList.toggle("is-stuck", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    var links = Array.prototype.slice.call(document.querySelectorAll('.nav a[href^="#"]'));
    var sections = links.map(function (a) {
      return document.querySelector(a.getAttribute("href"));
    });
    if ("IntersectionObserver" in window) {
      var spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var id = "#" + entry.target.id;
          links.forEach(function (a) {
            a.classList.toggle("is-active", a.getAttribute("href") === id);
          });
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      sections.forEach(function (s) { if (s) spy.observe(s); });
    }
  }

  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      Array.prototype.forEach.call(items, function (el) { el.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    Array.prototype.forEach.call(items, function (el) { io.observe(el); });
  }

  function initCounters() {
    var nums = document.querySelectorAll(".count b[data-value]");
    if (!nums.length) return;
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function format(el, v) {
      var f = el.getAttribute("data-format");
      if (f === "comma") return Math.round(v).toLocaleString("en-US");
      if (f === "m") return (v / 1000000).toFixed(1) + "M";
      return String(Math.round(v));
    }
    function run(el) {
      var target = parseFloat(el.getAttribute("data-value"));
      if (reduced) { el.textContent = format(el, target); return; }
      var start = null;
      var dur = 1100;
      function step(ts) {
        if (start === null) start = ts;
        var p = Math.min((ts - start) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = format(el, target * eased);
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = format(el, target);
      }
      requestAnimationFrame(step);
    }
    if (!("IntersectionObserver" in window)) {
      Array.prototype.forEach.call(nums, run);
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { run(entry.target); io.unobserve(entry.target); }
      });
    }, { threshold: 0.4 });
    Array.prototype.forEach.call(nums, function (el) { io.observe(el); });
  }

  function initForm() {
    var form = document.getElementById("contact-form");
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = (form.elements.name.value || "").trim();
      var email = (form.elements.email.value || "").trim();
      var msg = (form.elements.message.value || "").trim();
      if (!name || !email || !msg) {
        form.reportValidity();
        return;
      }
      var subject = "Message from " + name;
      var body = msg + "\n\n— " + name + " (" + email + ")";
      window.location.href = "mailto:mamdouhyasin30@gmail.com?subject=" +
        encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    });
  }

  renderSkills();
  initNav();
  initReveal();
  initCounters();
  initForm();
})();
