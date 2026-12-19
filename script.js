/*
  DIREWOOD SURPRISE GIFT — frontend-only edition
  Edit the campaign rewards below. No database or backend is used.
  Important: reward codes are reference codes for manual inbox verification,
  NOT secure or automatically redeemable coupon codes.
*/
const CONFIG = {
  shopUrl: "https://direwood.shop/",
  storageKey: "direwood-surprise-premium-v1",
  rewards: [
    { name: "5% OFF", description: "Enjoy 5% off an eligible DIREWOOD purchase.", probability: 40 },
    { name: "10% OFF", description: "Enjoy 10% off an eligible DIREWOOD purchase.", probability: 15 },
    { name: "FREE DELIVERY", description: "Get free delivery on an eligible DIREWOOD order.", probability: 15 },
    { name: "৳50 OFF", description: "Enjoy ৳50 off an eligible DIREWOOD purchase.", probability: 20 },
    { name: "৳100 OFF", description: "Enjoy ৳100 off an eligible DIREWOOD purchase.", probability: 10 }
  ]
};

const $ = (id) => document.getElementById(id);
const introScreen = $("intro-screen");
const revealScreen = $("reveal-screen");
const giftButton = $("gift-button");
const openCta = $("open-cta");
const confettiLayer = $("confetti-layer");

$("year").textContent = new Date().getFullYear();
document.querySelectorAll(".shop-button").forEach(a => a.href = CONFIG.shopUrl);

function weightedReward() {
  const total = CONFIG.rewards.reduce((sum, item) => sum + item.probability, 0);
  if (total <= 0) throw new Error("Reward probability total must be greater than zero.");
  let roll = Math.random() * total;
  for (const item of CONFIG.rewards) {
    roll -= item.probability;
    if (roll < 0) return item;
  }
  return CONFIG.rewards[CONFIG.rewards.length - 1];
}

function createReferenceCode() {
  // A friendly reference code for the customer to send in DIREWOOD Inbox.
  return "DW-" + Math.random().toString(36).slice(2, 8).toUpperCase();
}

function loadOrAssignReward() {
  try {
    const saved = localStorage.getItem(CONFIG.storageKey);
    if (saved) return JSON.parse(saved);
    const assigned = { ...weightedReward(), code: createReferenceCode() };
    localStorage.setItem(CONFIG.storageKey, JSON.stringify(assigned));
    return assigned;
  } catch {
    return { ...weightedReward(), code: createReferenceCode() };
  }
}

function makeConfetti() {
  confettiLayer.replaceChildren();
  for (let i = 0; i < 78; i++) {
    const bit = document.createElement("span");
    bit.className = "confetti";
    bit.style.left = Math.random() * 100 + "%";
    bit.style.animationDelay = (Math.random() * .7) + "s";
    bit.style.animationDuration = (2.2 + Math.random() * 1.8) + "s";
    bit.style.setProperty("--drift", ((Math.random() - .5) * 180) + "px");
    bit.style.background = ["#e8d39b", "#b18b49", "#f5f0e4", "#477b59"][i % 4];
    confettiLayer.appendChild(bit);
  }
  window.setTimeout(() => confettiLayer.replaceChildren(), 4800);
}

let opening = false;
function revealGift() {
  if (opening) return;
  opening = true;
  giftButton.classList.add("opening");
  giftButton.disabled = true;
  openCta.disabled = true;

  const reward = loadOrAssignReward();
  window.setTimeout(() => {
    $("reward-name").textContent = reward.name;
    $("reward-description").textContent = reward.description;
    $("reward-code").textContent = reward.code;
    introScreen.classList.add("hidden");
    revealScreen.classList.remove("hidden");
    makeConfetti();
    opening = false;
  }, 1050);
}

giftButton.addEventListener("click", revealGift);
openCta.addEventListener("click", revealGift);

$("copy-code").addEventListener("click", async () => {
  const code = $("reward-code").textContent;
  const button = $("copy-code");
  try {
    await navigator.clipboard.writeText(code);
  } catch {
    const field = document.createElement("textarea");
    field.value = code;
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    document.execCommand("copy");
    field.remove();
  }
  button.textContent = "COPIED ✓";
  window.setTimeout(() => button.textContent = "COPY CODE", 1800);
});

$("restart-button").addEventListener("click", () => {
  revealScreen.classList.add("hidden");
  introScreen.classList.remove("hidden");
  giftButton.classList.remove("opening");
  giftButton.disabled = false;
  openCta.disabled = false;
  opening = false;
});

// Floating gold dust / ambient particles
const particleHost = $("particles");
for (let i = 0; i < 24; i++) {
  const particle = document.createElement("i");
  particle.className = "particle";
  particle.style.left = Math.random() * 100 + "%";
  particle.style.top = (25 + Math.random() * 70) + "%";
  particle.style.setProperty("--dur", (5 + Math.random() * 8) + "s");
  particle.style.setProperty("--delay", (Math.random() * 8) + "s");
  particleHost.appendChild(particle);
}
