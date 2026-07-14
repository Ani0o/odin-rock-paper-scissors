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

    function playRound(humanChoice, computerChoice) {
        humanChoice = humanChoice.toLowerCase();

        if (humanChoice === computerChoice) {
            console.log("It's a tie");
        } else if (humanChoice === "rock" && computerChoice === "paper") {
            console.log("You lose! Paper beats Rock");
            computerScore++;
        } else if (humanChoice === "rock" && computerChoice === "scissors") {
            console.log("You win! Rock beats Scissors");
            humanScore++;
        } else if (humanChoice === "paper" && computerChoice === "rock") {
            console.log("You win! Paper beats Rock");
            humanScore++;
        } else if (humanChoice === "paper" && computerChoice === "scissors") {
            console.log("You lose! Scissors beats Paper");
            computerScore++;
        } else if (humanChoice === "scissors" && computerChoice === "rock") {
            console.log("You lose! Rock beats Scissors");
            computerScore++;
        } else if (humanChoice === "scissors" && computerChoice === "paper") {
            console.log("You win! Scissors beats Paper");
            humanScore++;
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


    if (humanScore > computerScore) {
        console.log("Your Score: ", humanScore);
        console.log("Computer Score: ", computerScore);
        console.log("You win the Game!");
    } else if (humanScore < computerScore) {
        console.log("Your Score: ", humanScore);
        console.log("Computer Score: ", computerScore);
        console.log("You lose the Game!");
    } else {
        console.log("Your Score: ", humanScore);
        console.log("Computer Score: ", computerScore);
        console.log("It's a tie");
    }
}

playGame();