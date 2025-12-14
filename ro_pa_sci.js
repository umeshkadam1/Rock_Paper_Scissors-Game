let userScore = 0;
let compScore = 0;

let choices = document.querySelectorAll(".choice");

let message = document.querySelector(".msg"); 

let userScorePara = document.querySelector("#user-score");
let compScorePara = document.querySelector("#comp-score");

// choices.forEach ((choice) => {
//   choice.addEventListener("click", () => {
//     const choiceId = choice.getAttribute("id");
//     console.log("clicked", choiceId);
//   });
// });
const genCompChoice = () => {
  // rock , paper , s
  const option = ["rock", "paper", "scissors"];
  const randomIdx = Math.floor(Math.random() * 3);
  // console.log(randomIdx);
  return option[randomIdx];
};

const drawGame = () => {
  console.log("Game Was Draw.");
  message.innerText = "Game was Draw. Play again !";
  message.style.backgroundColor = "#375170";
};

const showWinner = (userWin, userChoice, compChoice) => {
  if (userWin) {
    console.log("You Win.");
    userScore++;
    userScorePara.innerText = userScore;
    message.innerText = `You Win! Your ${userChoice} beats ${compChoice}.`;
    message.style.backgroundColor = "green";
  } else {
    console.log("Computer Win.");
    compScore++;
    compScorePara.innerText = compScore;
    message.innerText = `Computer Win. ${compChoice} beats Your ${userChoice}.`;
    message.style.backgroundColor = "red";
  }
};

const playGame = (userChoice) => {
  console.log("Your Choice is ", userChoice);
  // generate computer choice -> modular
  let compChoice = genCompChoice();
  console.log("Computer Choice is ", compChoice);

  if (userChoice === compChoice) {
    // draw Game
    drawGame();
  } else {
    let userWin = true;

    if (userChoice === "rock") {
      // paper , scissors
      userWin = compChoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      // rock , scissors
      userWin = compChoice === "scissors" ? false : true;
    } else {
      // rock , paper
      userWin = compChoice === "rock" ? false : true;
    }
    showWinner(userWin , userChoice , compChoice);
  }
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    playGame(userChoice);
  });
});
