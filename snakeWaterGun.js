const choices = ["snake", "water", "gun"];

function getComputerChoice() {
    const idx = Math.floor(Math.random() * 3);
    return choices[idx];
}

function getResult(user, computer) {
    if (user === computer) return "It's a tie!";
    if (
        (user === "snake" && computer === "water") ||
        (user === "water" && computer === "gun") ||
        (user === "gun" && computer === "snake")
    ) {
        return "You win!";
    }
    return "You lose!";
}

function play(userChoice) {
    const computerChoice = getComputerChoice();
    const result = getResult(userChoice, computerChoice);
    document.getElementById("result").innerHTML =
        `You chose <b>${userChoice}</b>.<br>Computer chose <b>${computerChoice}</b>.<br><b>${result}</b>`;
}