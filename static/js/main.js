// Framework examples: show which mechanisms each example uses
var examples = document.querySelectorAll("#framework .fw.ex");
function setActive(key) {
  examples.forEach(function (ex) { ex.classList.toggle("on", ex.dataset.ex === key); });
  document.querySelectorAll("#framework .form[data-for]").forEach(function (el) {
    el.classList.toggle("dim", !!key && el.dataset.for !== key);
  });
}
examples.forEach(function (ex) {
  var key = ex.dataset.ex;
  ex.addEventListener("mouseenter", function () { setActive(key); });
  ex.addEventListener("focus", function () { setActive(key); });
  ex.addEventListener("mouseleave", function () { setActive(null); });
  ex.addEventListener("blur", function () { setActive(null); });
});

// BibTeX copy button
document.querySelectorAll("button.copy").forEach(function (btn) {
  btn.addEventListener("click", function () {
    var el = document.getElementById(btn.dataset.target);
    if (!el || !navigator.clipboard) return;
    navigator.clipboard.writeText(el.textContent).then(function () {
      btn.textContent = "Copied";
      setTimeout(function () { btn.textContent = "Copy"; }, 1500);
    });
  });
});
