console.log("Hello World");

function getComputerChoice() {
	const randomNumber  = Math.floor(Math.random() * 3);

	if(randomNumber  <= 1) {
		return "rock";
	} else if(randomNumber  <= 2) {
		return "paper";
	} else {
		return "scissors";
	}
}

function getHumanChoice() {
	const UserInput = prompt("Please choose rock, paper, or scissors");
	return UserInput;
}

let computerScore = 0;
let humanScore = 0;

function playRound(humanChoice, computerChoice) {
	const human = humanChoice.toLowerCase();
	const computer = computerChoice.toLowerCase();

	if(human === computer) {
		console.log(`It's a tie!`);
		return;
	} else if (
						( human === `rock` && computer === `scissors`) ||
						(human === `paper` && computer === `rock`) ||
						(human === `scissors` && computer === `paper`) 
	) {

		console.log(`You win! ${human} beats ${computer}`);
	  humanScore++;

	} else {
		console.log(`You lose! ${computer} beats ${human}`);
		computerScore++;
	}

}

function playGame() {

	console.log("Welcome to Rock, Paper, Scissors!");

	console.log('Round 1');
	playRound(getHumanChoice(), getComputerChoice());

	console.log('Round 2');
	playRound(getHumanChoice(), getComputerChoice());
	
	console.log('Round 3');
	playRound(getHumanChoice(), getComputerChoice());

	console.log(`Round 4`);
	playRound(getHumanChoice(), getComputerChoice());

	console.log(`Round 5`);
	playRound(getHumanChoice(), getComputerChoice());

	console.log(`Game over`)
	console.log(`Final Score: You ${humanScore} - Computer ${computerScore}`);

	if(humanScore > computerScore) {
		console.log(`You win the game!`);
	} else if ( humanScore < computerScore) {
		console.log(`You lose the game!`);
	} else {
		console.log(`It's a tie game!`);
	}
}

console.log(playGame());