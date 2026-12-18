
const rockBtn = document.querySelector("#rock");
const paperBtn = document.querySelector("#paper");
const scissorsBtn = document.querySelector("#scissors");
 
rockBtn.addEventListener("click", ()=>{
  playround("rock", getCC());
});
paperBtn.addEventListener("click", ()=>{
  playround("paper", getCC());
});
scissorsBtn.addEventListener("click", ()=>{
  playround("scissors", getCC());
});

const result=document.querySelector("#results");


function getCC(){
  let num=Math.floor(Math.random()*3);
  if(num==0) return "rock";
  else if(num==1) return "paper";
  else if(num==2) return "scissors";
}

 let scoreCC=0;
 let scoreHC=0;
 let cnt=0;
 let gameOver=false;
function playround(humanchoice, computerchoice){
  let roundResult = "";
  let winner="";
  
  if (gameOver) {
    return;
}
  if(gameOver===false)
  {
  if(humanchoice===computerchoice) {
    roundResult = "its a tie";

    cnt++;
  }
  else if(humanchoice ==="rock" && computerchoice==="scissors" ||
          humanchoice ==="scissors" && computerchoice==="paper" ||
          humanchoice ==="paper" && computerchoice==="rock"  ) 
          {
          roundResult = "You win!";
          scoreHC++;
          cnt++;
          
          }
  else{
    roundResult = "Ai win!";
    scoreCC++;
    cnt++;
  }
  if(cnt===5 ) { 
    if(scoreHC > scoreCC)
    {
    winner = " you are winner , congrats " ;
    }
    else {
    winner = " Ai are winner , better luck next time" ;
    }
    gameOver=true;
  }
 
}
  result.textContent=`${roundResult}
                      Current Score:
                      1. Human :- ${scoreHC}
                      2. Ai :- ${scoreCC}
                      ${winner}`


}

