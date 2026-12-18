// The home page's menus, the module tour and the animations that play once a section is in view.
document.documentElement.classList.add("js");
document.addEventListener("DOMContentLoaded", function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var narrow = window.matchMedia("(max-width: 1000px)");

  // Menus (Sign in, and the small-screen menu): close on a click outside, on Escape, or on choosing a link.
  var pops = [].slice.call(document.querySelectorAll("details.pop"));
  document.addEventListener("click", function (e) {
    pops.forEach(function (d) { if (d.open && !d.contains(e.target)) d.open = false; });
  });
  pops.forEach(function (d) {
    d.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && d.open) { d.open = false; d.querySelector("summary").focus(); }
    });
    d.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { d.open = false; }); });
  });

  // The jury-screen route and the case-file sweep play once, when their section comes into view.
  var dots = [].slice.call(document.querySelectorAll("circle[data-end]"));
  if (reduce.matches) {
    dots.forEach(function (c) {
      var xy = c.getAttribute("data-end").split(" ");
      c.querySelector("animateMotion").remove();
      c.setAttribute("cx", xy[0]); c.setAttribute("cy", xy[1]);
    });
  }
  var plays = [].slice.call(document.querySelectorAll("[data-play]"));
  function play(el) {
    el.classList.add("play");
    el.querySelectorAll("animateMotion").forEach(function (m) { m.beginElement(); });
  }
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { play(en.target); io.unobserve(en.target); } });
    }, { threshold: 0.35 });
    plays.forEach(function (el) { io.observe(el); });
  } else {
    plays.forEach(play);
  }

  // The module tour. On a wide screen it moves to the next module every 7 seconds until someone uses it, points at
  // it or presses Stop. On a narrow screen it never moves, and the chosen module opens under its own button.
  var tabs = [].slice.call(document.querySelectorAll(".tab[data-tab]"));
  var screens = [].slice.call(document.querySelectorAll(".screen[data-screen]"));
  var panel = document.getElementById("panel");
  if (!tabs.length || !panel) return;
  var home = panel.parentNode, stopBtn = document.getElementById("tour-pause"), plat = document.getElementById("platform");
  var cur = 0, auto = !reduce.matches && !narrow.matches, timer = null;

  function place() {
    if (narrow.matches) tabs[cur].insertAdjacentElement("afterend", panel);
    else if (panel.parentNode !== home) home.appendChild(panel);
  }
  function show(i) {
    cur = i;
    tabs.forEach(function (t, j) {
      t.setAttribute("aria-pressed", j === i ? "true" : "false");
      t.classList.toggle("auto", auto);
      var b = t.querySelector(".bar"); b.style.animation = "none"; void b.offsetWidth; b.style.animation = "";
    });
    screens.forEach(function (s, j) { s.hidden = j !== i; });
    place();
  }
  function run() { clearInterval(timer); timer = setInterval(function () { show((cur + 1) % tabs.length); }, 7000); }
  function stop() {
    clearInterval(timer);
    if (!auto) return;
    auto = false;
    tabs.forEach(function (t) { t.classList.remove("auto"); });
    stopBtn.hidden = true;
  }

  tabs.forEach(function (t, j) { t.addEventListener("click", function () { stop(); show(j); }); });
  stopBtn.addEventListener("click", function () { stop(); tabs[cur].focus(); });
  plat.addEventListener("focusin", stop);
  plat.addEventListener("pointerenter", function () { if (auto) { clearInterval(timer); plat.classList.add("hold"); } });
  plat.addEventListener("pointerleave", function () { plat.classList.remove("hold"); if (auto) { show(cur); run(); } });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) clearInterval(timer); else if (auto) { show(cur); run(); }
  });
  narrow.addEventListener("change", function () { if (narrow.matches) stop(); place(); });

  stopBtn.hidden = !auto;
  show(0);
  if (auto) run();
});
