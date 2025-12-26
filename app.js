let userScore = 0;
let computerScore = 0;
let userChoice;
let choice = ['rock', 'paper', 'scissors'];
let emojis ={'rock': '👊🏼', 'paper': '✋🏼', 'scissors':'✌🏼'};

function game (){
    let computerChoice = choice[Math.floor(Math.random() * 3)];
    let result = '';
    if(userChoice === computerChoice){
        result = `It's a tie 🤝🏼 , Try again 💗`  
    }
    else if(userChoice === 'rock' && computerChoice === 'scissors' || userChoice === 'paper' && computerChoice === 'rock' || userChoice === 'scissors' && computerChoice === 'paper'){
        //template literals method  =`` , &{}
        result = `You win!🎉 You choose ${emojis[userChoice]} and computer choose ${emojis[computerChoice]}`; 
        userScore++;  
    }
    else{
        result= `Computer wins!🎉 Computer choose ${emojis[computerChoice]} and You choose ${emojis[userChoice]}`;
        computerScore++;
    }

    document.getElementById('result').innerHTML  = result;
    document.getElementById('score').innerHTML =`score: You - ${userScore}, computer - ${computerScore}`;
}