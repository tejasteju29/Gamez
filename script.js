let playerScore = 0;
let computerScore = 0;

const reverseDict = {
    "-1": "Water 💧",
    "0": "Gun 🔫",
    "1": "Snake 🐍"
};

const yourDict = {
    "w": -1,
    "g": 0,
    "s": 1
};

function play(choice){

    const player = yourDict[choice];

    const choices = [-1,0,1];

    const computer = choices[Math.floor(Math.random()*3)];

    document.getElementById("playerChoice").innerHTML =
    "You chose : " + reverseDict[player];

    document.getElementById("computerChoice").innerHTML =
    "Computer chose : " + reverseDict[computer];

    let result="";

    if(player===computer){

        result="It's Draw 🤝";
    }

    else if(

        (computer==-1 && player==1) ||

        (computer==0 && player==-1) ||

        (computer==1 && player==0)

    ){

        result="You Win 🎉";

        playerScore++;

    }

    else{

        result="Computer Wins 😢";

        computerScore++;

    }

    document.getElementById("winner").innerHTML=result;

    document.getElementById("playerScore").innerHTML=playerScore;

    document.getElementById("computerScore").innerHTML=computerScore;

}

function resetGame(){

    playerScore=0;

    computerScore=0;

    document.getElementById("playerScore").innerHTML=0;

    document.getElementById("computerScore").innerHTML=0;

    document.getElementById("playerChoice").innerHTML="";

    document.getElementById("computerChoice").innerHTML="";

    document.getElementById("winner").innerHTML="";
}