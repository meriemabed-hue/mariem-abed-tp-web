
// Get HTML elements
let buttons = document.querySelectorAll(".choice");
let result = document.getElementById("result");
let computerChoice = document.getElementById("computer-choice");
let playerScore = document.getElementById("player-score");
let computerScore = document.getElementById("computer-score");
let resetButton = document.getElementById("reset-button");

// Scores
let playerPoints = 0;
let computerPoints = 0;

// Computer chooses randomly
function playGame(playerChoice) {

    let choices = ["rock", "paper", "scissors"];

    let randomNumber = Math.floor(Math.random() * 3);

    let computer = choices[randomNumber];

    computerChoice.textContent = "Computer: " + computer;

    // Check the winner
    if (playerChoice === computer) {
        result.textContent = "It's a draw!";
    }

    else if (
        (playerChoice === "rock" && computer === "scissors") ||
        (playerChoice === "paper" && computer === "rock") ||
        (playerChoice === "scissors" && computer === "paper")
    ) {
        result.textContent = "You win!";
        playerPoints++;
    }

    else {
        result.textContent = "Computer wins!";
        computerPoints++;
    }

    // Update scores
    playerScore.textContent = playerPoints;
    computerScore.textContent = computerPoints;
}

// Listen to button clicks
buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        let choice = button.getAttribute("data-choice");

        playGame(choice);

    });

});

// Reset the game
resetButton.addEventListener("click", function() {

    playerPoints = 0;
    computerPoints = 0;

    playerScore.textContent = 0;
    computerScore.textContent = 0;

    result.textContent = "Make your choice!";
    computerChoice.textContent = "Computer: -";

});
