"use strict";
const $ = (s) => document.querySelectorAll(s),
  root = document.documentElement,
  calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const tb = document.getElementById("theme");
function theme(t) {
  root.dataset.theme = t;
  tb.textContent = t == "light" ? "Dark Mode" : "Light Mode";
  try {
    localStorage.setItem("t", t);
  } catch (e) {}
}
try {
  theme(localStorage.getItem("t") || "dark");
} catch (e) {
  theme("dark");
}
tb.onclick = () => theme(root.dataset.theme == "light" ? "dark" : "light");
$(".filter button").forEach(
  (b) =>
    (b.onclick = () => {
      $(".filter button").forEach((x) =>
        x.setAttribute("aria-pressed", x == b),
      );
      $("#skills .row").forEach(
        (r) =>
          (r.hidden =
            b.textContent.trim() != "All" &&
            r.querySelector("h3").textContent.trim() != b.textContent.trim()),
      );
    }),
);
addEventListener(
  "scroll",
  () => {
    document.getElementById("bar").style.width =
      (scrollY / (root.scrollHeight - innerHeight)) * 100 + "%";
    let id = "";
    $("section[id]").forEach((s) => {
      if (s.getBoundingClientRect().top < 200) id = s.id;
    });
    $("nav a").forEach((a) => a.classList.toggle("on", a.hash == "#" + id));
  },
  { passive: true },
);
if (!calm) {
  const ph = document.querySelector(".photo");
  addEventListener("pointermove", (e) => {
    root.style.setProperty("--x", e.clientX + "px");
    root.style.setProperty("--y", e.clientY + "px");
  });
  ph.onpointermove = (e) => {
    const r = ph.getBoundingClientRect();
    ph.style.transform = `perspective(800px) rotateY(${((e.clientX - r.left) / r.width - 0.5) * 10}deg) rotateX(${(0.5 - (e.clientY - r.top) / r.height) * 10}deg)`;
  };
  ph.onpointerleave = () => (ph.style.transform = "");
  const words = [
      "Java Developer",
      "Full Stack Learner",
      "Android App Builder",
      "Problem Solver",
    ],
    el = document.getElementById("type");
  let w = 0,
    n = words[0].length,
    d = -1;
  (function tick() {
    n += d;
    el.textContent = words[w].slice(0, n);
    let t = d > 0 ? 90 : 45;
    if (n == words[w].length) {
      d = -1;
      t = 1800;
    } else if (!n) {
      d = 1;
      w = (w + 1) % words.length;
    }
    setTimeout(tick, t);
  })();
  $("[data-n]").forEach((s) => {
    let i = 0;
    const max = +s.dataset.n,
      t = setInterval(() => {
        s.textContent = ++i;
        if (i >= max) clearInterval(t);
      }, 900 / max);
  });
}

const sky = document.createElement("canvas");
sky.id = "stars";
document.body.prepend(sky);
const pen = sky.getContext("2d");
const stars = Array.from({ length: 110 }, () => ({
  x: Math.random(),
  y: Math.random(),
  r: Math.random() * 1.6 + 0.4,
  v: Math.random() * 0.0004 + 0.0001,
}));
function drawStars() {
  sky.width = innerWidth;
  sky.height = innerHeight;
  pen.fillStyle = "rgba(199,112,240,.7)";
  stars.forEach((s) => {
    if (!calm) s.y = (s.y - s.v + 1) % 1;
    pen.beginPath();
    pen.arc(s.x * sky.width, s.y * sky.height, s.r, 0, 7);
    pen.fill();
  });
  if (!calm) requestAnimationFrame(drawStars);
}
drawStars();
