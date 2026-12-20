(function () {
  "use strict";

  var root = document.documentElement;
  var toggle = document.querySelector(".theme-toggle");
  var darkQuery = window.matchMedia("(prefers-color-scheme: dark)");

  function effectiveTheme() {
    var explicit = root.getAttribute("data-theme");
    if (explicit === "light" || explicit === "dark") {
      return explicit;
    }
    return darkQuery.matches ? "dark" : "light";
  }

  function syncToggle() {
    if (!toggle) {
      return;
    }
    var theme = effectiveTheme();
    toggle.setAttribute(
      "aria-label",
      theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
    );
  }

  if (toggle) {
    syncToggle();

    toggle.addEventListener("click", function () {
      var next = effectiveTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("theme", next);
      } catch (error) {
        /* Storage can be unavailable in private browsing. */
      }
      syncToggle();
    });

    if (typeof darkQuery.addEventListener === "function") {
      darkQuery.addEventListener("change", syncToggle);
    }
  }

  var rotator = document.querySelector(".role-rotator");
  if (rotator) {
    var roles = (rotator.getAttribute("data-roles") || "")
      .split("|")
      .map(function (role) {
        return role.trim();
      })
      .filter(Boolean);
    var reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    var index = 0;
    var intervalId = null;
    var fadeId = null;

    function advance() {
      if (roles.length < 2) {
        return;
      }
      rotator.classList.add("is-fading");
      fadeId = window.setTimeout(function () {
        index = (index + 1) % roles.length;
        rotator.textContent = roles[index];
        rotator.classList.remove("is-fading");
        fadeId = null;
      }, 220);
    }

    function start() {
      if (intervalId || reduceQuery.matches || roles.length < 2) {
        return;
      }
      intervalId = window.setInterval(advance, 3400);
    }

    function stop() {
      if (intervalId) {
        window.clearInterval(intervalId);
        intervalId = null;
      }
      if (fadeId) {
        window.clearTimeout(fadeId);
        fadeId = null;
      }
      rotator.classList.remove("is-fading");
    }

    start();

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        stop();
      } else {
        start();
      }
    });

    if (typeof reduceQuery.addEventListener === "function") {
      reduceQuery.addEventListener("change", function () {
        if (reduceQuery.matches) {
          stop();
        } else {
          start();
        }
      });
    }
  }
})();
