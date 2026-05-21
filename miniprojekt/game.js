let currentScene = "q1";
let playerChoices = [];

// Inicjalizacja gry
function initGame() {
  currentScene = "q1";
  playerChoices = [];
  updateScene();
  setupEventListeners();
}

function updateScene() {
  const scene = scenarios[currentScene];
  updateStoryText(scene.text);
  const choiceTexts = scene.choices.map((choice) => choice.text);
  updateChoices(choiceTexts);
  updateStats(playerChoices);
  if (scene.choices.length === 0) {
    showRestartButton();
  } else {
    hideRestartButton();
  }
}
function makeChoice(choiceIndex) {
  const scene = scenarios[currentScene];

  if (scene.choices[choiceIndex]) {
    playerChoices.push(scene.choices[choiceIndex].text);
    currentScene = scene.choices[choiceIndex].next;
    updateScene();
  }
}
function restartGame() {
  location.reload();
}
function setupEventListeners() {
  document.getElementById("choiceA").onclick = () => makeChoice(0);
  document.getElementById("choiceB").onclick = () => makeChoice(1);
  document.getElementById("choiceC").onclick = () => makeChoice(2);
  document.getElementById("resetBtn").onclick = restartGame;
}
document.addEventListener("DOMContentLoaded", initGame);
