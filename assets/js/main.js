/* Project filter chips on the homepage. Progressive enhancement: without JS every card is shown. */
(function () {
  "use strict";

  var chips = document.querySelectorAll("[data-filter]");
  var cards = document.querySelectorAll("[data-tags]");
  if (!chips.length || !cards.length) return;

  function applyFilter(name) {
    cards.forEach(function (card) {
      var tags = (card.getAttribute("data-tags") || "").split(/\s+/);
      var show = name === "all" || tags.indexOf(name) !== -1;
      card.hidden = !show;
    });
    chips.forEach(function (chip) {
      chip.setAttribute("aria-pressed", chip.getAttribute("data-filter") === name ? "true" : "false");
    });
  }

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      applyFilter(chip.getAttribute("data-filter"));
    });
  });
})();
