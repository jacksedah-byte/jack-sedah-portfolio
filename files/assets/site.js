/* ==========================================================================
   Jack Sedah — Portfolio interactions
   Plain JavaScript. No dependencies.

   TO UPDATE THE CONTACT EMAIL:
   Change CONTACT_EMAIL below, then update the label above the email in
   index.html (it currently says "AFRINNET Foundation office").
   ========================================================================== */

(function () {
  "use strict";

  var CONTACT_EMAIL = "info@afrinnet.com";

  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  var header = document.querySelector(".site-header");
  var progressBar = document.getElementById("scroll-progress-bar");
  var navLinks = Array.prototype.slice.call(document.querySelectorAll("[data-nav]"));
  var focusItems = Array.prototype.slice.call(document.querySelectorAll(".focus-item"));
  var timeline = document.querySelector("[data-timeline]");
  var timelineBar = document.querySelector(".timeline-progress");
  var menuToggle = document.querySelector(".menu-toggle");
  var mobileMenu = document.getElementById("mobile-menu");
  var contactForm = document.getElementById("contact-form");
  var formStatus = document.getElementById("form-status");
  var leadershipPanel = document.querySelector(".leadership-panel");
  var leadershipToggle = document.querySelector(".leadership-toggle");
  var leadershipLabel = leadershipToggle ? leadershipToggle.querySelector(".toggle-label") : null;

  /* ---------- Contact email: one source of truth in this file ---------- */
  function applyContactEmail() {
    document.querySelectorAll("[data-contact-email]").forEach(function (link) {
      link.setAttribute("href", "mailto:" + CONTACT_EMAIL);
    });

    document.querySelectorAll("[data-contact-email-text]").forEach(function (node) {
      node.textContent = CONTACT_EMAIL;
    });

    document.querySelectorAll(".mobile-email").forEach(function (link) {
      link.setAttribute("href", "mailto:" + CONTACT_EMAIL);
      link.textContent = CONTACT_EMAIL;
    });

    if (contactForm) {
      contactForm.setAttribute("action", "mailto:" + CONTACT_EMAIL);
    }
  }

  /* ---------- Active section in the navigation ---------- */
  var sectionMap = {
    home: "home",
    focus: "focus",
    work: "work",
    experience: "experience",
    recognition: "experience",
    research: "about",
    about: "about",
    contact: "contact"
  };

  var sectionOrder = ["home", "focus", "work", "experience", "recognition", "research", "about", "contact"];
  var sections = sectionOrder
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);

  function setActiveNav(id) {
    navLinks.forEach(function (link) {
      var active = link.getAttribute("data-nav") === id;
      link.classList.toggle("is-active", active);
      if (active) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function updateActiveNav() {
    if (!sections.length) {
      return;
    }

    var probe = window.scrollY + window.innerHeight * 0.38;
    var current = "home";

    for (var i = 0; i < sections.length; i++) {
      var top = sections[i].getBoundingClientRect().top + window.scrollY;
      if (probe >= top) {
        current = sectionMap[sections[i].id] || current;
      }
    }

    setActiveNav(current);
  }

  /* ---------- Timeline progression ---------- */
  function updateTimeline() {
    if (!timeline || !timelineBar || prefersReducedMotion.matches) {
      return;
    }

    var rect = timeline.getBoundingClientRect();
    var viewport = window.innerHeight || document.documentElement.clientHeight;
    var start = viewport * 0.72;
    var end = viewport * 0.3;
    var distance = rect.height + (start - end);
    var ratio = distance > 0 ? (start - rect.top) / distance : 1;
    var progress = Math.max(0, Math.min(1, ratio));

    timelineBar.style.transform = "scaleY(" + progress + ")";
  }

  /* ---------- Header state, progress bar and scroll updates ---------- */
  function updateOnScroll() {
    var y = window.scrollY || document.documentElement.scrollTop || 0;

    if (header) {
      header.classList.toggle("is-scrolled", y > 12);
    }

    if (progressBar) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      progressBar.style.transform = "scaleX(" + ratio + ")";
    }

    updateActiveNav();
    updateTimeline();
  }

  var scrollTicking = false;

  function onScroll() {
    if (scrollTicking) {
      return;
    }
    scrollTicking = true;
    window.requestAnimationFrame(function () {
      updateOnScroll();
      scrollTicking = false;
    });
  }

  /* ---------- Mobile navigation ---------- */
  var menuCloseTimer = null;
  var lastFocusBeforeMenu = null;

  function openMenu() {
    if (!menuToggle || !mobileMenu) {
      return;
    }

    window.clearTimeout(menuCloseTimer);
    lastFocusBeforeMenu = document.activeElement;
    mobileMenu.hidden = false;
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close menu");
    document.body.classList.add("menu-open");

    window.requestAnimationFrame(function () {
      mobileMenu.classList.add("is-open");
    });

    var firstLink = mobileMenu.querySelector("a, button");
    if (firstLink) {
      firstLink.focus({ preventScroll: true });
    }
  }

  function closeMenu(returnFocus) {
    if (!menuToggle || !mobileMenu) {
      return;
    }

    mobileMenu.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
    document.body.classList.remove("menu-open");

    window.clearTimeout(menuCloseTimer);
    menuCloseTimer = window.setTimeout(function () {
      mobileMenu.hidden = true;
    }, 300);

    if (returnFocus !== false && lastFocusBeforeMenu && typeof lastFocusBeforeMenu.focus === "function") {
      lastFocusBeforeMenu.focus({ preventScroll: true });
    }
  }

  function initMobileMenu() {
    if (!menuToggle || !mobileMenu) {
      return;
    }

    menuToggle.addEventListener("click", function () {
      var isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      if (isOpen) {
        closeMenu(true);
      } else {
        openMenu();
      }
    });

    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        closeMenu(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        closeMenu(true);
      }
    });

    mobileMenu.addEventListener("keydown", function (event) {
      if (event.key !== "Tab") {
        return;
      }

      var focusable = Array.prototype.slice
        .call(mobileMenu.querySelectorAll("a[href], button:not([disabled])"))
        .filter(function (el) { return el.offsetParent !== null; });

      if (!focusable.length) {
        return;
      }

      var first = focusable[0];
      var last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 1024 && menuToggle.getAttribute("aria-expanded") === "true") {
        closeMenu(false);
      }
    });
  }

  /* ---------- Focus areas: exclusive accordion ---------- */
  function initFocusAccordion() {
    if (!focusItems.length) {
      return;
    }

    focusItems.forEach(function (item) {
      var trigger = item.querySelector(".focus-trigger");
      var panel = item.querySelector(".focus-panel");

      if (!trigger || !panel) {
        return;
      }

      var isOpen = item.classList.contains("is-open");
      trigger.setAttribute("aria-expanded", String(isOpen));
      panel.setAttribute("aria-hidden", String(!isOpen));

      trigger.addEventListener("click", function () {
        focusItems.forEach(function (other) {
          var otherTrigger = other.querySelector(".focus-trigger");
          var otherPanel = other.querySelector(".focus-panel");
          var shouldOpen = other === item;

          other.classList.toggle("is-open", shouldOpen);

          if (otherTrigger) {
            otherTrigger.setAttribute("aria-expanded", String(shouldOpen));
          }
          if (otherPanel) {
            otherPanel.setAttribute("aria-hidden", String(!shouldOpen));
          }
        });
      });
    });
  }

  /* ---------- Leadership list: show more / fewer ---------- */
  function initLeadershipToggle() {
    if (!leadershipPanel || !leadershipToggle || !leadershipLabel) {
      return;
    }

    leadershipToggle.hidden = false;

    leadershipToggle.addEventListener("click", function () {
      var expanded = leadershipPanel.classList.toggle("is-expanded");
      leadershipToggle.setAttribute("aria-expanded", String(expanded));
      leadershipLabel.textContent = expanded ? "Show fewer roles" : "Show all roles";
    });
  }

  /* ---------- Scroll reveals ---------- */
  function initReveals() {
    var elements = Array.prototype.slice.call(document.querySelectorAll(".reveal"));

    if (!elements.length) {
      return;
    }

    function showAll() {
      elements.forEach(function (el) {
        el.classList.add("is-visible");
      });
    }

    if (
      !("IntersectionObserver" in window) ||
      !("animate" in Element.prototype) ||
      prefersReducedMotion.matches
    ) {
      showAll();
      return;
    }

    var observer = new IntersectionObserver(
      function (entries, revealObserver) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) {
            return;
          }

          var el = entry.target;
          var delay = parseFloat(window.getComputedStyle(el).getPropertyValue("--reveal-delay")) || 0;

          el.classList.add("is-visible");

          el.animate(
            [
              { opacity: 0, transform: "translateY(20px)" },
              { opacity: 1, transform: "translateY(0)" }
            ],
            {
              duration: 800,
              delay: delay,
              easing: "cubic-bezier(0.16, 1, 0.3, 1)",
              fill: "backwards"
            }
          );

          revealObserver.unobserve(el);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" }
    );

    elements.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ---------- Contact form: prepares a ready-to-send email draft ---------- */
  function initContactForm() {
    if (!contactForm) {
      return;
    }

    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      if (formStatus) {
        formStatus.textContent = "";
        formStatus.removeAttribute("data-state");
      }

      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }

      var data = new FormData(contactForm);
      var name = String(data.get("name") || "").trim();
      var email = String(data.get("email") || "").trim();
      var topic = String(data.get("topic") || "General enquiry").trim();
      var message = String(data.get("message") || "").trim();

      if (!name || !email || !message) {
        if (formStatus) {
          formStatus.textContent = "Please complete your name, email and message.";
          formStatus.setAttribute("data-state", "error");
        }
        return;
      }

      var subject = "Portfolio enquiry — " + topic;
      var body = [
        "Name: " + name,
        "Email: " + email,
        "Subject: " + topic,
        "",
        message,
        "",
        "— Prepared from Jack Sedah's portfolio"
      ].join("\n");

      var mailto = "mailto:" + CONTACT_EMAIL +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

      if (formStatus) {
        formStatus.textContent = "Your email app should now open with the message ready to send.";
        formStatus.setAttribute("data-state", "ok");
      }

      window.location.href = mailto;
    });
  }

  /* ---------- Start ---------- */
  applyContactEmail();
  initMobileMenu();
  initFocusAccordion();
  initLeadershipToggle();
  initContactForm();
  initReveals();

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  window.addEventListener("load", updateOnScroll);

  if (typeof prefersReducedMotion.addEventListener === "function") {
    prefersReducedMotion.addEventListener("change", function () {
      if (prefersReducedMotion.matches) {
        document.querySelectorAll(".reveal").forEach(function (el) {
          el.classList.add("is-visible");
        });
      }
      updateOnScroll();
    });
  }

  updateOnScroll();
})();
