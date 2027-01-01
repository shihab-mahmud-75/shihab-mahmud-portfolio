// Shihab Mahmud — Portfolio interactions
// Plain JavaScript, no dependencies.

(function () {
  "use strict";

  /* ---------- Scroll progress bar ---------- */
  var progressBar = document.querySelector(".progress-bar");

  function updateProgress() {
    var scrollTop = window.scrollY || document.documentElement.scrollTop;
    var docHeight = document.documentElement.scrollHeight - window.innerHeight;
    var ratio = docHeight > 0 ? scrollTop / docHeight : 0;
    progressBar.style.width = (ratio * 100).toFixed(2) + "%";
  }

  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
  updateProgress();

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  /* ---------- Mobile menu ---------- */
  var menuToggle = document.getElementById("menu-toggle");
  var siteNav = document.getElementById("site-nav");

  function closeMenu() {
    siteNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
  }

  menuToggle.addEventListener("click", function () {
    var isOpen = siteNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });

  siteNav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeMenu();
  });

  /* ---------- Active nav link ---------- */
  var navLinks = siteNav.querySelectorAll("a[href^='#']");
  var sections = [];

  navLinks.forEach(function (link) {
    var section = document.querySelector(link.getAttribute("href"));
    if (section) sections.push({ link: link, section: section });
  });

  if ("IntersectionObserver" in window && sections.length) {
    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            sections.forEach(function (item) {
              item.link.classList.toggle("active", item.section === entry.target);
            });
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach(function (item) { navObserver.observe(item.section); });
  }

  /* ---------- FAQ accordion ----------
     Desktop (hover-capable): hovering an item opens its answer and it
     stays expanded when the cursor moves away — it only collapses when
     a different item is hovered/focused/opened (one open at a time).
     Click / tap toggles and pins. Keyboard focus opens too. */
  var faqItems = document.querySelectorAll(".faq-item");
  var hoverCapable = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  function openFaq(item) {
    faqItems.forEach(function (other) {
      if (other !== item) closeFaq(other);
    });
    var answer = item.querySelector(".faq-answer");
    item.classList.add("open");
    answer.style.maxHeight = answer.scrollHeight + "px";
    item.querySelector(".faq-question").setAttribute("aria-expanded", "true");
  }

  function closeFaq(item) {
    item.classList.remove("open");
    item.removeAttribute("data-pinned");
    item.querySelector(".faq-answer").style.maxHeight = null;
    item.querySelector(".faq-question").setAttribute("aria-expanded", "false");
  }

  faqItems.forEach(function (item) {
    var button = item.querySelector(".faq-question");

    if (hoverCapable) {
      // No mouseleave handler on purpose: the answer stays expanded
      // after the cursor moves away, until another item opens.
      item.addEventListener("mouseenter", function () { openFaq(item); });
    }

    button.addEventListener("click", function () {
      if (item.hasAttribute("data-pinned")) {
        closeFaq(item);
      } else if (item.classList.contains("open")) {
        item.setAttribute("data-pinned", "true"); // pin the hover-opened answer
      } else {
        openFaq(item);
        item.setAttribute("data-pinned", "true");
      }
    });

    button.addEventListener("focus", function () { openFaq(item); });
  });

  window.addEventListener("resize", function () {
    faqItems.forEach(function (item) {
      if (item.classList.contains("open")) {
        var answer = item.querySelector(".faq-answer");
        answer.style.maxHeight = answer.scrollHeight + "px";
      }
    });
  });

  /* ---------- 3D tilt + cursor glow on every box ---------- */
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!reduceMotion && finePointer) {
    var tiltEls = document.querySelectorAll(
      ".card, .work-card, .process-card, .highlights li, .info-list > div"
    );
    tiltEls.forEach(function (el) {
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width;
        var py = (e.clientY - r.top) / r.height;
        el.style.setProperty("--mx", (px * 100) + "%");
        el.style.setProperty("--my", (py * 100) + "%");
        el.style.transition = "transform 0.12s ease-out";
        el.style.transform =
          "perspective(900px) rotateX(" + ((0.5 - py) * 8).toFixed(2) + "deg)" +
          " rotateY(" + ((px - 0.5) * 8).toFixed(2) + "deg)" +
          " translateY(-5px) scale(1.015)";
      });
      el.addEventListener("pointerleave", function () {
        el.style.transition = "transform 0.45s ease";
        el.style.transform = "";
      });
    });
  }
})();
