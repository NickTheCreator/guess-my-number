"use strict";
/************************/
/* Start of the progect */
/************************/

// Declaring the variables
let dice = Math.trunc(Math.random() * 20) + 1;
let scoreNumber = 20;
let highscoreNumber = 0;

// Creating function helpers
const displayMessage = function (message) {
	document.querySelector(".message").textContent = message;
};

const displayScore = function (message) {
	document.querySelector(".score").textContent = message;
};

// Updating the score based if the player already lost or not
const updateScore = function (message) {
	if (scoreNumber > 1) {
		displayScore(--scoreNumber);
		document.querySelector(".message").textContent = message;
	} else {
		displayScore("0");
		displayMessage("You lost!");
	}
};

// Checking if the guess is bigger or smaller than the actual number
const checkNumber = function (numberToCheck, number) {
	if (numberToCheck > number) {
		updateScore("Too High!");
	} else if (numberToCheck < number) {
		updateScore("Too low!");
	}
};

// Event listener for the check button
document.querySelector(".check").addEventListener("click", () => {
	const guess = Number(document.querySelector(".guess").value);
	if (!guess || guess > 20) {
		displayMessage(`No number!`);
		alert(`Invalid number, pls insert a number between 1 and 20`);
	} else if (guess === dice) {
		displayMessage(`Correct Number`);

		document.querySelector("body").style.backgroundColor = "#60b347";
		document.querySelector(".number").style.width = "30rem";
		document.querySelector(".number").textContent = dice;

		if (scoreNumber > highscoreNumber) {
			highscoreNumber = scoreNumber;

			document.querySelector(".highscore").textContent = highscoreNumber;
		}
	} else {
		checkNumber(guess, dice);
	}
});

// Event listener for the again button
document.querySelector(".again").addEventListener("click", () => {
	scoreNumber = 20;
	dice = Math.trunc(Math.random() * 20) + 1;

	document.querySelector("body").style.backgroundColor = "#222";
	document.querySelector(".number").style.width = "15rem";
	document.querySelector(".number").textContent = "?";
	document.querySelector(".guess").value = "";

	displayMessage(`Start guessing...`);
	displayScore(scoreNumber);
});
