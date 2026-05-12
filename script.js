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

let scoreNumber = 20;
let highscoreNumber;

// Generating the secret number
let dice;
dice = Math.trunc(Math.random() * 20) + 1;
console.log(`You rolled a ${dice}`);


// Checking if the number is bigger or smaller
const checkNumber = function (numberToCheck, number) {
	if (numberToCheck > number) {
		if(scoreNumber>0){
		document.querySelector(".message").textContent = `Too High!`;
		document.querySelector('.score').textContent = scoreNumber--;
		}else{
			document.querySelector('.score').textContent='0';
			document.querySelector('.message').textContent = 'You lost!';
		}
	} else if (numberToCheck < number) {
		if(scoreNumber>0){
		document.querySelector(".message").textContent = `Too Low!`;
		document.querySelector('.score').textContent=scoreNumber--
	}else{
			document.querySelector('.score').textContent='0';
			document.querySelector('.message').textContent = 'You lost!';
		}
	}
};
// document.querySelector(".check").addEventListener("click", () => console.log(document.querySelector(".guess").value));
document.querySelector(".check").addEventListener("click", () => {
	const guess = Number(document.querySelector(".guess").value);
	if (!guess) {
		document.querySelector(".message").textContent = `No number!`;
		console.log(`Invalid number, pls insert a number`);
	} else if (checkNumber(guess, dice)) {
	} else if (guess === dice) {
		document.querySelector(".message").textContent = `Correct Number`;
		document.querySelector('body').style.backgroundColor='#60b347';
		document.querySelector('.number').style.width='30rem';
		document.querySelector('.number').textContent=dice;

		//FIXME review the logic behind the highscore number
		document.querySelector('.highscore').textContent=scoreNumber+1;
		console.log(guess, dice);
	}
});




//TODO Add the logic behind the again buttom (addEventListener(click,()=>{}, reset color of body, ocult the guess number score=20))