// Abstract and Cite buttons: show or hide the box under the paper.
document.addEventListener("click", function (e) {
  var b = e.target.closest("button[aria-controls]");
  if (!b) return;
  var box = document.getElementById(b.getAttribute("aria-controls"));
  var open = b.getAttribute("aria-expanded") === "true";
  b.setAttribute("aria-expanded", open ? "false" : "true");
  box.hidden = open;
});
