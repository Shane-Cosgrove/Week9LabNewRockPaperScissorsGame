var roundsPlayed = 0;
var userWon= false;

function playGame(playerChoice) {
	
	if(userWon) {
		document.getElementById('result').innerHTML += "<br><strong>Good stuff, you've won!</strong> No need to continue!";
		return;
	}
	
	if (roundsPlayed >= 3) {
		document.getElementById('result').innerHTML += "<br><strong>Game over, unfortunately!</strong> You've played all 3 rounds!";
		return;
	}
	
	var choices = ['rock', 'paper', 'scissors'];
	var computerChoice = choices[Math.floor(Math.random() * 3)];
	
	var resultMessage = "Round " + (roundsPlayed + 1) + ": You chose <strong>" + playerChoice + "</strong>. Computer chose <strong>" + computerChoice + "</strong>.<br>";
	
	
		
	if (playerChoice === computerChoice) {
		resultMessage += "<span class='text-secondary'>It's a draw!</span>";
		
	} else if (playerChoice === 'rock') {
		if (computerChoice === 'scissors') {
			resultMessage += "<span class='text-success'>You win this one! Rock smashes Scissors!</span>";
			userWon=true;
			
			document.getElementById('result').innerHTML += resultMessage;
			document.getElementById('result').innerHTML += "<br><strong>Well done, you've won the game!</strong>";
			return;
		
		}else {
			resultMessage += "<span class='text-danger'>Unlucky, you lost this one! Paper covers Rock.</span>";
		}
		
	} else if (playerChoice === 'paper') {
		if (computerChoice ==='rock') {
			resultMessage += "<span class='text-success'>You win! Paper covers Rock.</span>";
			userWon=true;
			document.getElementById('result').innerHTML += resultMessage;
			document.getElementById('result').innerHTML += "<br><strong>Well done, you've won the game!</strong>";
			return;
			
		} else {
			resultMessage += "<span class='text-danger'>Unlucky, you lost this one! Scissors slices Paper.</span>";
		}
	} else if (playerChoice === 'scissors') {
		if (computerChoice === 'paper') {
			resultMessage += "<span class='text-success'>You win this one! Scissors slices Paper</span>";
			userWon=true;
			document.getElementById('result').innerHTML += resultMessage;
			document.getElementById('result').innerHTML += "<br><strong>Well done, you've won the game!</strong>";
			return;
			
		} else {
			resultMessage += "<span class='text-danger'>Unlucky, you lost this one! Rock smashes Scissors.</span>";
		}
		
	}
	
	document.getElementById('result').innerHTML += resultMessage;
	roundsPlayed = roundsPlayed + 1;
	
	//check if game ends 
	if (roundsPlayed === 3 && !userWon) {
		document.getElementById('result').innerHTML += "<br><strong> Game Over! You've played all 3 rounds!</strong>";
		
	}
	
}

function disableButton() {
	var buttons = document.querySelectorAll('.choice');
	for(var i = 0; i < buttons.length; i++) {
		buttons[i].disabled = true;
	}
}
