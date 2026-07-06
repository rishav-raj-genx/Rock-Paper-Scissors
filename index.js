const choices = ["rock", "paper", "scissors"];

const score = {
  player: 0,
  computer: 0,
  tie: 0
};

const choiceButtons = document.querySelectorAll(".choice-btn");
const playerScoreEl = document.getElementById("player-score");
const computerScoreEl = document.getElementById("computer-score");
const tieScoreEl = document.getElementById("tie-score");
const resultEl = document.getElementById("result");
const detailsEl = document.getElementById("round-details");
const playerChoiceEl = document.getElementById("player-choice");
const computerChoiceEl = document.getElementById("computer-choice");
const resetBtn = document.getElementById("reset-btn");

function capitalize(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function updateScoreboard() {
  playerScoreEl.textContent = score.player;
  computerScoreEl.textContent = score.computer;
  tieScoreEl.textContent = score.tie;
}

function getComputerChoice() {
  const randomIndex = Math.floor(Math.random() * choices.length);
  return choices[randomIndex];
}

function playRound(playerChoice) {
  const computerChoice = getComputerChoice();

  let outcome = "tie";
  if (playerChoice !== computerChoice) {
    const winningMap = {
      rock: "scissors",
      paper: "rock",
      scissors: "paper"
    };

    outcome = winningMap[playerChoice] === computerChoice ? "player" : "computer";
  }

  if (outcome === "player") {
    score.player += 1;
    resultEl.textContent = "You win this round!";
  } else if (outcome === "computer") {
    score.computer += 1;
    resultEl.textContent = "Computer wins this round!";
  } else {
    score.tie += 1;
    resultEl.textContent = "It's a tie!";
  }

  updateScoreboard();
  playerChoiceEl.textContent = capitalize(playerChoice);
  computerChoiceEl.textContent = capitalize(computerChoice);
  detailsEl.textContent = `${capitalize(playerChoice)} vs ${capitalize(computerChoice)}`;
}

function resetGame() {
  score.player = 0;
  score.computer = 0;
  score.tie = 0;
  updateScoreboard();
  resultEl.textContent = "Make your move!";
  detailsEl.textContent = "Choose rock, paper, or scissors.";
  playerChoiceEl.textContent = "-";
  computerChoiceEl.textContent = "-";
}

choiceButtons.forEach((button) => {
  button.addEventListener("click", () => playRound(button.dataset.choice));
});

resetBtn.addEventListener("click", resetGame);

updateScoreboard();
