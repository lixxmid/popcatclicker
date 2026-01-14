// ================== VARIABLES ==================

// Load saved progress or start fresh
let points = Number(localStorage.getItem("points")) || 0;
let pointsPerClick = Number(localStorage.getItem("pointsPerClick")) || 1;
let popcatCoins = Number(localStorage.getItem("popcatCoins")) || 0;
let rebirths = Number(localStorage.getItem("rebirths")) || 0;
let rebirthCost = Number(localStorage.getItem("rebirthCost")) || 1_000_000;
let upgradeCost = Number(localStorage.getItem("upgradeCost")) || 10;
let sellGain = 1;

// Anti-cheat
let clickCount = 0;
let lastSecond = Date.now();
let cheatingDetected = false;
let progressInterval = null;

// ================== ELEMENTS ==================
const pointsDisplay = document.getElementById("points");
const coinsDisplay = document.getElementById("coins");
const clickButton = document.getElementById("clickButton");
const upgradeButton = document.getElementById("upgradeButton");
const sellButton = document.getElementById("sellButton");
const sellAllButton = document.getElementById("sellAllButton");
const rebirthButton = document.getElementById("rebirthButton");
const popcat = document.getElementById("popcat");

// Menu
const menuButton = document.getElementById("menuButton");
const menuOptions = document.getElementById("menuOptions");
const closeMenu = document.getElementById("closeMenu");
const showLocalLeaderboard = document.getElementById("showLocalLeaderboard");
const showGlobalLeaderboard = document.getElementById("showGlobalLeaderboard");

// Virus popup
const virusPopup = document.getElementById("virusPopup");
const closeVirus = document.getElementById("closeVirus");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const ipText = document.getElementById("ipText");
const locationText = document.getElementById("locationText");

// PopCat images
const closedImg = "https://i.pinimg.com/236x/82/08/1c/82081c806846779d0e1e1f32f135efe7.jpg";
const openImg = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRP8ZYin291CmWKfnR7c4Z99JBq4MX-KrsG9g&s";

// ================== DISPLAY ==================
function updateDisplay() {
  pointsDisplay.textContent = points;
  coinsDisplay.textContent = popcatCoins;
}

// ================== LEADERBOARD ==================
function updateLeaderboard() {
  let scores = JSON.parse(localStorage.getItem("popcatScores")) || [];
  if (points > Math.max(...scores, 0)) scores.push(points);
  scores.sort((a, b) => b - a);
  scores = scores.slice(0, 5);
  localStorage.setItem("popcatScores", JSON.stringify(scores));
}

// ================== MENU ==================
menuButton.addEventListener("click", () => {
  menuOptions.style.display = menuOptions.style.display === "flex" ? "none" : "flex";
});

closeMenu.addEventListener("click", () => {
  menuOptions.style.display = "none";
});

showLocalLeaderboard.addEventListener("click", () => {
  const scores = JSON.parse(localStorage.getItem("popcatScores")) || [];
  alert(`Your best score: ${Math.max(...scores, 0)}`);
});

showGlobalLeaderboard.addEventListener("click", () => {
  const scores = JSON.parse(localStorage.getItem("popcatScores")) || [];
  alert(`Global best score: ${Math.max(...scores, 0) + 50}`);
});

// ================== ANTI-CHEAT ==================
function checkClicksPerSecond() {
  const now = Date.now();
  if (now - lastSecond >= 1000) {
    if (clickCount > 13 && !cheatingDetected) {
      cheatingDetected = true;
      virusPopup.style.display = "block";
      startFakeDownload();
      startFakeIPDetection();
    }
    clickCount = 0;
    lastSecond = now;
  }
}

// ================== FAKE VIRUS ==================
function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateFakeIP() {
  return `${rand(1,255)}.${rand(0,255)}.${rand(0,255)}.${rand(1,255)}`;
}

function startFakeIPDetection() {
  ipText.textContent = "Detecting IP...";
  setTimeout(() => {
    ipText.textContent = `IP Address: ${generateFakeIP()}`;
  }, 1200);

  setTimeout(() => {
    locationText.textContent = "Location: " + locations[Math.floor(Math.random() * locations.length)];
  }, 2200);
}

function startFakeDownload() {
  let progress = 0;
  progressBar.style.width = "0%";

  progressInterval = setInterval(() => {
    progress += rand(3, 10);
    if (progress >= 100) {
      progress = 100;
      clearInterval(progressInterval);
      progressText.textContent = "Download complete...";
    } else {
      progressText.textContent = `Downloading virus_bomb.exe... ${progress}%`;
    }
    progressBar.style.width = progress + "%";
  }, 300);
}

closeVirus.addEventListener("click", () => {
  virusPopup.style.display = "none";
  clearInterval(progressInterval);
  cheatingDetected = false;
});

// ================== GAME ==================
clickButton.addEventListener("click", () => {
  if (cheatingDetected) return;

  clickCount++;
  checkClicksPerSecond();

  points += pointsPerClick;
  localStorage.setItem("points", points);
  updateDisplay();

  popcat.src = openImg;
  setTimeout(() => (popcat.src = closedImg), 150);
});

upgradeButton.addEventListener("click", () => {
  if (popcatCoins >= upgradeCost) {
    popcatCoins -= upgradeCost;
    pointsPerClick++;
    upgradeCost = Math.floor(upgradeCost * 1.5);

    localStorage.setItem("popcatCoins", popcatCoins);
    localStorage.setItem("pointsPerClick", pointsPerClick);
    localStorage.setItem("upgradeCost", upgradeCost);

    upgradeButton.textContent = `Upgrade (${upgradeCost})`;
    updateDisplay();
  }
});

sellButton.addEventListener("click", () => {
  if (points >= 10) {
    points -= 10;
    popcatCoins += sellGain;

    localStorage.setItem("points", points);
    localStorage.setItem("popcatCoins", popcatCoins);
    updateDisplay();
  }
});

sellAllButton.addEventListener("click", () => {
  if (points < 10) {
    alert("Not enough points to sell!");
    return;
  }

  const coinsGained = Math.floor(points / 10);
  points = points % 10;
  popcatCoins += coinsGained;

  localStorage.setItem("points", points);
  localStorage.setItem("popcatCoins", popcatCoins);
  updateDisplay();
});

rebirthButton.addEventListener("click", () => {
  if (points >= rebirthCost) {
    points = 0;
    pointsPerClick++;
    rebirths++;
    rebirthCost *= 2;

    localStorage.setItem("points", points);
    localStorage.setItem("pointsPerClick", pointsPerClick);
    localStorage.setItem("rebirths", rebirths);
    localStorage.setItem("rebirthCost", rebirthCost);

    rebirthButton.textContent = `Rebirth (${rebirthCost.toLocaleString()})`;
    updateDisplay();
  }
});

// ================== INITIALIZE ==================
upgradeButton.textContent = `Upgrade (${upgradeCost})`;
rebirthButton.textContent = `Rebirth (${rebirthCost.toLocaleString()})`;
updateDisplay();
updateLeaderboard();

// ================== FORCE RESET ON LOAD ==================
virusPopup.style.display = "none";
cheatingDetected = false;
clickCount = 0;
lastSecond = Date.now();
