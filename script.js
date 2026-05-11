"use strict";

// console.log(document.querySelector(".message").textContent);

// document.querySelector(".message").textContent = `Correct Number`;

// document.querySelector(".score").textContent;
// document.querySelector(".highscore").textContent;

// // Para conseguir manipular valores que vem dos inputs se usa '.value'
// document.querySelector(".guess ").value;
// console.log(document.querySelector(".guess").value);

/************************/
/* Start of the progect */
/************************/

// Generating the secret number
let dice;
dice = Math.trunc(Math.random() * 20) + 1;
console.log(`You rolled a ${dice}`);

const checkNumber = function (numberToCheck, number) {
	if (numberToCheck > number) {
		document.querySelector(".message").textContent = `Too High!`;
	} else if (numberToCheck < number) {
		document.querySelector(".message").textContent = `Too Low!`;
	}
};
// document.querySelector(".check").addEventListener("click", () => console.log(document.querySelector(".guess").value));
document.querySelector(".check").addEventListener("click", () => {
	const guess = Number(document.querySelector(".guess").value);
	if (!guess) {
		document.querySelector(".message").textContent = `No number!`;
		console.log(`Invalid number, pls insert a number`);
	} else if (checkNumber(guess, dice)) {
	} else if (checkNumber(guess, dice)) {
	} else if (guess === dice) {
		document.querySelector(".message").textContent = `Correct Number`;
		console.log(guess, dice);
	}
});
