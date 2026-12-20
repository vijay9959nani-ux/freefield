const reel = document.getElementById("reel");
const reelAudio = document.getElementById("reelAudio");
const rain = document.getElementById("rain");
const notification = document.getElementById("notification");
const memory = document.getElementById("memory");
const caption = document.getElementById("caption");
const captionText = document.getElementById("captionText");
const progressBar = document.getElementById("progressBar");
const playButton = document.getElementById("play");
const restartButton = document.getElementById("restart");
const messages = [...document.querySelectorAll(".message")];

for (let i = 0; i < 38; i += 1) {
  const drop = document.createElement("span");
  drop.className = "drop";
  drop.style.left = `${Math.random() * 100}%`;
  drop.style.height = `${6 + Math.random() * 9}%`;
  drop.style.opacity = `${0.25 + Math.random() * 0.55}`;
  drop.style.setProperty("--speed", `${0.7 + Math.random() * 1.1}s`);
  drop.style.setProperty("--delay", `${-Math.random() * 2}s`);
  rain.appendChild(drop);
}

const scenes = [
  { at: 0, text: "హైదరాబాద్… అర్ధరాత్రి 11:47" },
  { at: 4200, text: "ఆరు నెలల silence" },
  { at: 7400, text: "టింగ్…" },
  { at: 9200, text: "విహాన్… నువ్వు నన్ను మర్చిపోయావా?" },
  { at: 12400, text: "ఆ మాటలు ఒక్కటే కాదు… గుర్తు!" },
  { at: 14800, text: "ఇషితా: నేను… ఇషితాని." },
  { at: 17800, text: "నమ్మిన నిజం… నిజం కాదు." },
  { at: 21000, text: "ఆరు నెలల నిశ్శబ్దం మళ్లీ మొదలైంది" },
  { at: 24600, text: "“నిన్ను ద్వేషించినా పర్లేదు… ఒకసారి విను.”" },
  { at: 27800, text: "కొనసాగుతుంది…" }
];

let startedAt = performance.now();
let pausedAt = 0;
let playing = true;
let frame = 0;
let sceneIndex = -1;

function setCaption(text) {
  captionText.textContent = text;
  caption.classList.remove("flash");
  void caption.offsetWidth;
  caption.classList.add("flash");
}

function showMessage(index) {
  if (messages[index]) messages[index].classList.add("show");
}

function reset() {
  startedAt = performance.now();
  pausedAt = 0;
  sceneIndex = -1;
  playing = true;
  notification.classList.remove("show");
  memory.classList.remove("show");
  messages.forEach((message) => message.classList.remove("show"));
  progressBar.style.width = "0";
  playButton.textContent = "❚❚";
  reelAudio.pause();
  reelAudio.currentTime = 0;
  reelAudio.play().catch(() => {});
  frame = requestAnimationFrame(tick);
}

function tick(now) {
  if (!playing) return;
  const elapsed = now - startedAt;
  const clamped = Math.min(elapsed, 30000);
  progressBar.style.width = `${(clamped / 30000) * 100}%`;

  while (sceneIndex + 1 < scenes.length && elapsed >= scenes[sceneIndex + 1].at) {
    sceneIndex += 1;
    setCaption(scenes[sceneIndex].text);
  }

  if (elapsed >= 1200 && elapsed < 7000) notification.classList.add("show");
  if (elapsed >= 6800 && elapsed < 14800) notification.classList.remove("show");
  if (elapsed >= 7000 && elapsed < 9200) memory.classList.add("show");
  if (elapsed >= 9200) memory.classList.remove("show");
  if (elapsed >= 9200) showMessage(0);
  if (elapsed >= 12400) showMessage(1);
  if (elapsed >= 14800) showMessage(2);
  if (elapsed >= 17800) showMessage(3);

  if (elapsed < 30000) {
    frame = requestAnimationFrame(tick);
  } else {
    playing = false;
    playButton.textContent = "▶";
  }
}

playButton.addEventListener("click", () => {
  if (playing) {
    pausedAt = performance.now();
    playing = false;
    cancelAnimationFrame(frame);
    reel.classList.add("paused");
    playButton.textContent = "▶";
    reelAudio.pause();
  } else {
    const elapsed = pausedAt ? pausedAt - startedAt : 0;
    startedAt = performance.now() - elapsed;
    playing = true;
    reel.classList.remove("paused");
    playButton.textContent = "❚❚";
    reelAudio.play().catch(() => {});
    frame = requestAnimationFrame(tick);
  }
});

restartButton.addEventListener("click", reset);
reset();
