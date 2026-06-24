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