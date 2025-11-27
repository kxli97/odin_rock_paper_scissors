console.log("Hello World");

let humanScore = 0;
let computerScore = 0;
const humanScoreDisplay = document.getElementById('human-score');
const computerScoreDisplay = document.getElementById('computer-score');
const roundInfo = document.getElementById('round-info');
const buttons = document.querySelectorAll("button");

function getComputerChoice() {
    let randomNumber = Math.random();

    if (randomNumber >= 0 && randomNumber< 1/3) {
        return 'rock';
    }
    else if (randomNumber >= 1/3 && randomNumber < 2/3) {
        return 'paper';
    }
    else if (randomNumber >= 2/3 && randomNumber < 1) {
        return 'scissors';
    }
}

// function getHumanChoice() {
//     let humanInput = prompt("Please type your input: ");
//     return humanInput;
// };


function updateScoreDisplay() {
    humanScoreDisplay.textContent = humanScore;
    computerScoreDisplay.textContent = computerScore;
};

function displayRoundResult(humanChoice, computerChoice, result){
    const resultText = document.createElement('p');
    resultText.className = 'round-result';
    resultText.textContent = `You chose ${humanChoice}, computer chose ${computerChoice}. ${result}`;
    roundInfo.appendChild(resultText);
};

function displayWinner(winner) {
    const winnerText = document.createElement('p');
    winnerText.className = 'winner';
    winnerText.textContent = `🎉 ${winner} wins the game! 🎉`;
    roundInfo.appendChild(winnerText);

    const resetButton = document.createElement('button');
    resetButton.className = 'reset-button'; 
    resetButton.textContent = 'Play Again';
    resetButton.style.marginTop = '20px';
    resetButton.addEventListener('click', resetGame);
    roundInfo.appendChild(resetButton);
};

function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();
    computerChoice = computerChoice.toLowerCase();

    if ((humanChoice == 'rock' && computerChoice == 'scissors') 
        ||
        (humanChoice == 'scissors' && computerChoice == 'paper')
        ||
        (humanChoice == 'paper' && computerChoice == 'rock')) {
            humanScore ++;
        }
    else {
        computerScore ++;
    }
    let result = ''

    if (humanScore > computerScore) {result = "You won!"};
    if (humanScore == computerScore) {result = "It's a tie!"};
    if (humanScore < computerScore) {result = 'Computer Won!'};

    displayRoundResult(humanChoice, computerChoice, result);
    updateScoreDisplay();

    if (humanScore === 5) {
        displayWinner('Human');
    } else if (computerScore === 5) {
        displayWinner('Computer');
    }
};



buttons.forEach((button) => {
  // and for each one we add a 'click' listener
  button.addEventListener("click", () => {
    // console.log(button.id);
    playRound(button.id, getComputerChoice());
  });
});


function resetGame() {
    humanScore = 0;
    computerScore = 0;
    humanScoreDisplay.textContent = 0;
    computerScoreDisplay.textContent = 0;
    roundInfo.innerHTML = '';
    
    // Re-enable game buttons
    buttons.forEach((button) => {
        button.disabled = false;
    });
};





// function playGame() {

//     for (i = 0; i < 5; i++) {
//         let humanChoice = getHumanChoice();
//         let computerChoice = getComputerChoice();
//         playRound(humanChoice, computerChoice);
//     }

//     return 'Human Score: ' + String(humanScore) + '; Computer Score: ' + String(computerScore);
// }