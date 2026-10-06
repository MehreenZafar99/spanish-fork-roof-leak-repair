/*
 * Roof Leak Pros - site behaviour
 * Written for this site; no libraries. Loaded with `defer` on every page.
 *
 *   setupMenu()    phone-width menu button, in-place sub-menus, Escape to close
 *   setupFaq()     FAQ list: one answer open at a time
 *   setupSteps()   process list: clicking a step updates the photo card
 *   setupImages()  placeholder state for images that have not been added yet
 */
(function () {
  "use strict";

  var PHONE_LAYOUT = window.matchMedia("(max-width: 860px)");

  function each(selector, root, fn) {
    Array.prototype.forEach.call((root || document).querySelectorAll(selector), fn);
  }

  /* ---- menu ---------------------------------------------------------- */
  function setupMenu() {
    var button = document.querySelector(".menu-btn");
    var menu = document.getElementById("site-menu");
    if (!button || !menu) return;

    function setOpen(open) {
      menu.classList.toggle("is-open", open);
      button.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.classList.toggle("no-scroll", open);
      if (!open) each(".menu__group.is-open", menu, function (g) { g.classList.remove("is-open"); });
    }

    button.addEventListener("click", function () {
      setOpen(!menu.classList.contains("is-open"));
    });

    // On phones the first tap on "Services" / "Areas" unfolds its list
    // instead of following the link; the list ends with an "All ..." link.
    each(".menu__group > a", menu, function (link) {
      link.addEventListener("click", function (event) {
        if (!PHONE_LAYOUT.matches) return;
        event.preventDefault();
        var group = link.parentNode;
        var opening = !group.classList.contains("is-open");
        each(".menu__group.is-open", menu, function (g) { g.classList.remove("is-open"); });
        group.classList.toggle("is-open", opening);
        link.setAttribute("aria-expanded", opening ? "true" : "false");
      });
    });

    // Following any real link closes the sheet (matters for #anchors).
    each("a", menu, function (link) {
      if (link.parentNode.classList.contains("menu__group")) return;
      link.addEventListener("click", function () { setOpen(false); });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menu.classList.contains("is-open")) {
        setOpen(false);
        button.focus();
      }
    });

    // Leaving the phone layout (rotate / resize) resets everything.
    var reset = function () { if (!PHONE_LAYOUT.matches) setOpen(false); };
    if (PHONE_LAYOUT.addEventListener) PHONE_LAYOUT.addEventListener("change", reset);
    else if (PHONE_LAYOUT.addListener) PHONE_LAYOUT.addListener(reset);
  }

  /* ---- FAQ ----------------------------------------------------------- */
  function setupFaq() {
    each(".qa-list", null, function (list) {
      var items = list.querySelectorAll("article");
      function show(item, open) {
        var btn = item.querySelector("button");
        var sign = btn && btn.querySelector("b");
        item.classList.toggle("is-open", open);
        if (btn) btn.setAttribute("aria-expanded", open ? "true" : "false");
        if (sign) sign.textContent = open ? "\u2212" : "+";
      }
      Array.prototype.forEach.call(items, function (item) {
        var btn = item.querySelector("button");
        if (!btn) return;
        btn.addEventListener("click", function () {
          var wasOpen = item.classList.contains("is-open");
          Array.prototype.forEach.call(items, function (other) { show(other, false); });
          if (!wasOpen) show(item, true);
        });
      });
    });
  }

  /* ---- process steps ------------------------------------------------- */
  function setupSteps() {
    each(".steps", null, function (section) {
      var steps = section.querySelectorAll(".steps__list article");
      var num = section.querySelector("[data-step-num]");
      var title = section.querySelector("[data-step-title]");
      var text = section.querySelector("[data-step-text]");
      var bar = section.querySelector(".steps__bar span");
      if (!steps.length) return;

      function select(index) {
        Array.prototype.forEach.call(steps, function (step, i) {
          var current = i === index;
          step.classList.toggle("is-current", current);
          var b = step.querySelector("button");
          if (b) b.setAttribute("aria-expanded", current ? "true" : "false");
        });
        var step = steps[index];
        var heading = step.querySelector("button strong");
        var detail = step.querySelector("p");
        var n = index + 1;
        if (num) num.textContent = "STEP " + (n < 10 ? "0" + n : n);
        if (title && heading) title.textContent = heading.textContent;
        if (text) text.textContent = detail ? detail.textContent : "";
        if (bar) bar.style.width = (n / steps.length) * 100 + "%";
      }

      Array.prototype.forEach.call(steps, function (step, i) {
        var b = step.querySelector("button");
        if (b) b.addEventListener("click", function () { select(i); });
      });
    });
  }

  /* ---- images not added yet ----------------------------------------- */
  // A missing file would show the browser's broken-image icon; swap in an
  // empty pixel so the striped CSS placeholder is visible instead, and label
  // the box with the path the image should be saved to.
  function setupImages() {
    var EMPTY = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
    each("img[data-img]", null, function (image) {
      function missing() {
        if (image.classList.contains("is-missing")) return;
        image.classList.add("is-missing");
        image.title = "Image needed: assets/images/" + image.getAttribute("data-img");
        image.src = EMPTY;
      }
      if (image.complete && image.naturalWidth === 0) missing();
      else image.addEventListener("error", missing);
    });
  }

  setupMenu();
  setupFaq();
  setupSteps();
  setupImages();
})();
