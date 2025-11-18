console.log("Hello World")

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

function getHumanChoice() {
    let humanInput = prompt("Please type your input: ");
    return humanInput;
}

let humanScore = 0;
let computerScore = 0;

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
}

function playGame() {

    for (i = 0; i < 5; i++) {
        let humanChoice = getHumanChoice();
        let computerChoice = getComputerChoice();
        playRound(humanChoice, computerChoice);
    }

    return 'Human Score: ' + String(humanScore) + '; Computer Score: ' + String(computerScore);
}