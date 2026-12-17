
function getCC(){
  let num=Math.floor(Math.random()*3);
  if(num==0) return "rock";
  else if(num==1) return "paper";
  else if(num==2) return "scissor";
}
function getHC(){
  let play=prompt("enter your choice");
  return play.toLowerCase();

}
 let scoreCC=0;
 let scoreHC=0;
function playround(humanchoice, computerchoice){

  if(humanchoice===computerchoice) {
    console.log("Its a tie!");
  }
  else if(humanchoice ==="rock" && computerchoice==="scissor" ||
          humanchoice ==="scissor" && computerchoice==="paper" ||
          humanchoice ==="paper" && computerchoice==="rock"  ) 
          {
          console.log("You win!");
          scoreHC++;
          }
  else{
    console.log("AI Wins!");
    scoreCC++;
  }
}

function PlayGame()
{
  for(let i=0; i<5; i++)
  {
  const humanchoice=getHC();
  const computerchoice=getCC();
  playround(humanchoice,computerchoice);

  }
  console.log("Final Scores:");
  console.log("Your Score:" , scoreHC);
  console.log("AI score: ", scoreCC);

  
}
PlayGame();