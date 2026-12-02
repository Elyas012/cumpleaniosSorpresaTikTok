const sky = document.querySelector("#sky");
for (let i = 0; i < 90; i++) {
  const s = document.createElement("i");
  s.className = "star";
  const size = Math.random() * 2.5 + 1;
  s.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 100}%;width:${size}px;height:${size}px;animation-delay:${Math.random() * 4}s`;
  sky.appendChild(s);
}
const garden = document.querySelector(".garden-section");
const gardenScene = document.querySelector(".rose-garden");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const motionOption = document.querySelector("#motion-option");
if (reduceMotion.matches) motionOption.hidden = false;
document.querySelector("#enable-motion").addEventListener("click", () => {
  document.documentElement.classList.add("motion-enabled");
  motionOption.hidden = true;
  garden.classList.remove("in-view");
  void garden.offsetWidth;
  garden.classList.add("in-view");
});
const showGarden = () => garden.classList.add("in-view");
if ("IntersectionObserver" in window) {
  new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) showGarden();
      else garden.classList.remove("in-view");
    },
    { threshold: 0.2 },
  ).observe(gardenScene);
} else showGarden();
document.querySelector("#replay-garden").addEventListener("click", () => {
  garden.classList.remove("in-view");
  void garden.offsetWidth;
  showGarden();
});
setInterval(() => {
  if (
    reduceMotion.matches &&
    !document.documentElement.classList.contains("motion-enabled")
  )
    return;
  const petal = document.createElement("span");
  petal.className = "petal-fall";
  petal.setAttribute("aria-hidden", "true");
  petal.style.left = Math.random() * 100 + "vw";
  petal.style.setProperty("--duration", 6 + Math.random() * 4 + "s");
  petal.style.setProperty("--drift", -100 + Math.random() * 200 + "px");
  document.body.appendChild(petal);
  setTimeout(() => petal.remove(), 11000);
}, 900);
const messages = [
  "\u00a1Feliz cumplea\u00f1os, mi amor! Te amo much\u00edsimo \u2661",
  "Un abrazo gigante que cruza todos los kil\u00f3metros \u2661",
  "Eres una de mis razones favoritas para sonre\u00edr \u2728",
  "Que todos tus sue\u00f1os encuentren su camino \u2728",
  "Hoy y siempre, deseo verte muy feliz \u2661",
  "Te mando mil besitos hasta donde est\u00e1s \u2661",
  "Mi princesa hermosa, nunca olvides lo especial que eres \u2728",
  "Ojal\u00e1 pronto celebremos juntitos \u2661",
  "Gracias por ser t\u00fa, mi ni\u00f1a hermosa \u2661",
  "21 a\u00f1os iluminando el mundo \u2728",
  "Te elegir\u00eda una y mil veces, Elaine \u2661",
  "Aqu\u00ed va otro abrazo, por si el primero no fue suficiente \u2661",
  "\u00a1Te amoooo much\u00edsimo! \u2665",
];
let taps = 0;
document.querySelector("#heart").addEventListener("click", (e) => {
  taps++;
  const isSpecial = taps % 21 === 0;
  document.querySelector("#heart-count").textContent =
    (isSpecial ? 21 : taps % 21) + " / 21 latidos";
  document.querySelector("#response").textContent = isSpecial
    ? "\u00a121 latidos para celebrar tus 21 a\u00f1os! Te amo, Elaine \u2661"
    : messages[(taps - 1) % messages.length];
  document.querySelector("#heart-note").textContent = isSpecial
    ? "Mi deseo favorito es verte sonre\u00edr \u2728"
    : taps > 1
      ? "Sigue tocando, a\u00fan hay m\u00e1s amor para ti \u2661"
      : "Una peque\u00f1a sorpresa en cada latido";
  const box = e.currentTarget.getBoundingClientRect();
  const count = isSpecial ? 48 : 18;
  for (let i = 0; i < count; i++) {
    const heart = document.createElement("span");
    heart.className = "floating";
    heart.setAttribute("aria-hidden", "true");
    heart.textContent = ["\u2665", "\u2661", "\u2726", "\u2727"][i % 4];
    heart.style.left =
      box.left +
      box.width / 2 +
      (Math.random() - 0.5) * (isSpecial ? 320 : 180) +
      "px";
    heart.style.top = box.top + Math.random() * 50 + "px";
    heart.style.color = ["#ffb7cb", "#ffe1e9", "#e6a3c0", "#ffdd9e"][i % 4];
    heart.style.fontSize = 15 + Math.random() * 25 + "px";
    heart.style.animationDelay = Math.random() * 0.35 + "s";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 3400);
  }
  if (isSpecial) {
    const modal = document.querySelector("#surprise");
    if (typeof modal.showModal === "function" && !modal.open) modal.showModal();
    else if (!modal.open) modal.setAttribute("open", "");
  }
});
document.querySelector("#close-surprise").addEventListener("click", () => {
  const modal = document.querySelector("#surprise");
  if (typeof modal.close === "function") modal.close();
  else modal.removeAttribute("open");
  document.querySelector("#heart").focus();
});
