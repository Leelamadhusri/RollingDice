
/*function rollDice() {

    let diceNumber = Math.floor(Math.random() * 6) + 1;

    document.getElementById("dice").src =
        "images/die" + diceNumber + ".png";

    document.getElementById("result").innerText =
        "You rolled: " + diceNumber;
}*/

function rollDice() {

    let dice1 = Math.floor(Math.random() * 6) + 1;
    let dice2 = Math.floor(Math.random() * 6) + 1;

    document.getElementById("dice1").src =
        "images/die" + dice1 + ".png";

    document.getElementById("dice2").src =
        "images/die" + dice2 + ".png";

    if (dice1 > dice2) {
        document.getElementById("result").innerText = "Player Wins 🎉";
    }
    else if (dice1 < dice2) {
        document.getElementById("result").innerText = "Computer Wins 🤖";
    }
    else {
        document.getElementById("result").innerText = "It's a Draw 🤝";
    }
}
