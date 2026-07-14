function getNumber() {
    return Math.floor(Math.random() * 3);
}

function getComputerChoice() {
    let number = getNumber();

    if (number === 0) {
        return "rock";
    } else if (number === 1) {
        return "paper";
    } else if (number === 2) {
        return "scissors";
    }
}

function getHumanChoice() {
    let choice = prompt("Enter your choice: \n 1. Rock \n 2. Paper \n 3. Scissors", "");

    return choice;
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;
    let isGameOver = false;

    const result = document.querySelector("#result");
    const roundResult = document.createElement("div");
    const score = document.createElement("div");
    const gameResult = document.createElement("div");

    result.appendChild(roundResult);
    result.appendChild(score);
    result.appendChild(gameResult);

    score.innerText = `Your Score: ${humanScore}
    Computer Score: ${computerScore}`;


    function playRound(humanChoice, computerChoice) {
        if (isGameOver === true) return;

        if (humanChoice === computerChoice) {
            roundResult.textContent = "It's a tie";
        } else if (humanChoice === "rock" && computerChoice === "paper") {
            roundResult.textContent = "You lose! Paper beats Rock";
            computerScore++;
        } else if (humanChoice === "rock" && computerChoice === "scissors") {
            roundResult.textContent = "You win! Rock beats Scissors";
            humanScore++;
        } else if (humanChoice === "paper" && computerChoice === "rock") {
            roundResult.textContent = "You win! Paper beats Rock";
            humanScore++;
        } else if (humanChoice === "paper" && computerChoice === "scissors") {
            roundResult.textContent = "You lose! Scissors beats Paper";
            computerScore++;
        } else if (humanChoice === "scissors" && computerChoice === "rock") {
            roundResult.textContent = "You lose! Rock beats Scissors";
            computerScore++;
        } else if (humanChoice === "scissors" && computerChoice === "paper") {
            roundResult.textContent = "You win! Scissors beats Paper";
            humanScore++;
        }

        score.innerText = `Your Score: ${humanScore}
        Computer Score: ${computerScore}`;

        if (humanScore === 5) {
            gameResult.textContent = "You win the Game!";
            isGameOver = true;
        } else if (computerScore === 5) {
            gameResult.textContent = "You lose the Game!";
            isGameOver = true;
        }
    }


    const rock = document.querySelector("#rock");
    const paper = document.querySelector("#paper");
    const scissors = document.querySelector("#scissors");

    rock.addEventListener("click", (event) => {
        let computerChoice = getComputerChoice();
        playRound("rock", computerChoice);
    })

    paper.addEventListener("click", (event) => {
        let computerChoice = getComputerChoice();
        playRound("paper", computerChoice);
    })

    scissors.addEventListener("click", (event) => {
        let computerChoice = getComputerChoice();
        playRound("scissors", computerChoice);
    })
}

playGame();