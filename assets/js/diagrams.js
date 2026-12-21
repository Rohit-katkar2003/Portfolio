(function () {
  "use strict";

  var blocks = Array.prototype.slice.call(document.querySelectorAll(".mermaid"));
  if (!blocks.length || !window.mermaid) {
    return;
  }

  var sources = blocks.map(function (el) {
    return el.textContent.trim();
  });

  var PALETTE = {
    light: {
      text: "#1b1a17",
      line: "#b9b1a3",
      blue: "#2c6285",
      blueBg: "#e9f1f6",
      violet: "#6b4f9e",
      violetBg: "#efeaf7",
      amber: "#9a5f1f",
      amberBg: "#f7eee1",
      green: "#3c6f4a",
      greenBg: "#e8f1e9",
      rose: "#9c4453",
      roseBg: "#f8e9ec",
      slate: "#4f5d6b",
      slateBg: "#eceff1"
    },
    dark: {
      text: "#e9e5dc",
      line: "#6b6459",
      blue: "#8fc3e0",
      blueBg: "#17262f",
      violet: "#b9a3e6",
      violetBg: "#241d33",
      amber: "#e0b077",
      amberBg: "#2e2418",
      green: "#93c9a1",
      greenBg: "#1a2a1e",
      rose: "#e3a0ac",
      roseBg: "#2f1d22",
      slate: "#a9b6c2",
      slateBg: "#1e2429"
    }
  };

  var darkQuery = window.matchMedia("(prefers-color-scheme: dark)");
  var renderToken = 0;
  var rendering = false;
  var pending = false;

  function effectiveTheme() {
    var explicit = document.documentElement.getAttribute("data-theme");
    if (explicit === "light" || explicit === "dark") {
      return explicit;
    }
    return darkQuery.matches ? "dark" : "light";
  }

  function fillTokens(source, palette) {
    return source.replace(/\{\{(\w+)\}\}/g, function (match, key) {
      return palette[key] || "";
    });
  }

  function render() {
    if (rendering) {
      pending = true;
      return;
    }

    rendering = true;
    pending = false;
    var token = ++renderToken;
    var palette = PALETTE[effectiveTheme()];

    window.mermaid.initialize({
      startOnLoad: false,
      securityLevel: "strict",
      theme: "base",
      fontFamily: '"Inter", system-ui, -apple-system, "Segoe UI", sans-serif',
      themeVariables: {
        background: "transparent",
        primaryColor: palette.slateBg,
        primaryTextColor: palette.text,
        primaryBorderColor: palette.slate,
        lineColor: palette.line,
        secondaryColor: palette.blueBg,
        tertiaryColor: palette.violetBg,
        fontSize: "14px"
      },
      flowchart: {
        curve: "basis",
        htmlLabels: true,
        nodeSpacing: 36,
        rankSpacing: 44,
        padding: 12,
        useMaxWidth: true
      }
    });

    var jobs = blocks.map(function (el, index) {
      var source = fillTokens(sources[index], palette);
      return window.mermaid
        .render("mermaid-" + index + "-" + token, source)
        .then(function (result) {
          if (token !== renderToken) {
            return;
          }
          el.innerHTML = result.svg;
          el.setAttribute("data-rendered", "true");

          var svg = el.querySelector("svg");
          var viewBox = svg ? svg.getAttribute("viewBox") : null;
          if (viewBox) {
            var parts = viewBox.split(/\s+/);
            if (parts.length === 4) {
              el.style.setProperty("--diagram-width", parts[2] + "px");
            }
          }

          if (el.scrollWidth > el.clientWidth) {
            el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2;
          }
        })
        .catch(function (error) {
          if (token !== renderToken) {
            return;
          }
          el.setAttribute("data-error", "true");
          if (window.console && window.console.error) {
            window.console.error("Mermaid render failed:", error);
          }
        });
    });

    Promise.all(jobs).then(function () {
      rendering = false;
      if (pending) {
        render();
      }
    });
  }

  render();

  var observer = new MutationObserver(function () {
    render();
  });

  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"]
  });

  if (typeof darkQuery.addEventListener === "function") {
    darkQuery.addEventListener("change", render);
  }
})();
