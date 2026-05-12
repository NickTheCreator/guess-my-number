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

// Checking if the number is bigger or smaller
const checkNumber = function (numberToCheck, number) {
	if (numberToCheck > number) {
		updateScore("Too High!");
	} else if (numberToCheck < number) {
		updateScore("Too low!");
	}
};

// document.querySelector(".check").addEventListener("click", () => console.log(document.querySelector(".guess").value));
document.querySelector(".check").addEventListener("click", () => {
	const guess = Number(document.querySelector(".guess").value);
	if (!guess) {
		displayMessage(`No number!`);
		console.log(`Invalid number, pls insert a number`);
	} else if (guess === dice) {
		displayMessage(`Correct Number`);

		document.querySelector("body").style.backgroundColor = "#60b347";
		document.querySelector(".number").style.width = "30rem";
		document.querySelector(".number").textContent = dice;

		if (scoreNumber > highscoreNumber) {
			highscoreNumber = scoreNumber;

			document.querySelector(".highscore").textContent = highscoreNumber;
			console.log(guess, dice);
		}
	} else {
		checkNumber(guess, dice);
	}
});

//TODO: Add the logic behind the again buttom (addEventListener(click,()=>{}, reset color of body, ocult the guess number score=20))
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
