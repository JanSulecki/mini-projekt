function updateStoryText(text) {
  document.getElementById("storyText").textContent = text;
}
function updateChoices(choices) {
  const buttons = ["choiceA", "choiceB", "choiceC"];

  buttons.forEach((id, index) => {
    const button = document.getElementById(id);
    if (choices[index]) {
      button.textContent = choices[index];
      button.style.display = "block";
    } else {
      button.style.display = "none";
    }
  });
}
function updateStats(choices) {
  const statsHtml = choices
    .map((choice, index) => `${index + 1}. ${choice}`)
    .join("<br>");
  document.getElementById("stats").innerHTML = statsHtml;
}
function showRestartButton() {
  document.getElementById("choiceA").style.display = "none";
  document.getElementById("choiceB").style.display = "none";
  document.getElementById("choiceC").style.display = "none";
  document.getElementById("resetBtn").style.display = "block";
}
function hideRestartButton() {
  document.getElementById("choiceA").style.display = "block";
  document.getElementById("choiceB").style.display = "block";
  document.getElementById("choiceC").style.display = "block";
  document.getElementById("resetBtn").style.display = "none";
}
