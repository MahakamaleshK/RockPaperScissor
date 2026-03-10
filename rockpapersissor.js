let array = ["rock", "paper", "scissor", "lizard", "spock"];
let player1_score = Number(0);
let computer_score = Number(0);
let result;


function selected(player1, computer) {

  computer = Math.floor(Math.random() * 5) + 1;
  console.log("Computer :", array[computer - 1]);


  let player1_choice = document.getElementById("player1");
  player1_choice.innerText = `Player-1 choose : ${array[player1 - 1]}`;
  let computer_choice = document.getElementById("computer");
  computer_choice.innerText = `Computer choose : ${array[computer - 1]}`

  if (player1 == computer) {
    result = "Match Draw"
    console.log("match draw")

  }
  else if (player1 == 1 && (computer == 3 || computer == 4)) {
    result = "Player-1 Won"
    player1_score++
    console.log("you won")
  }
  else if (player1 == 2 && (computer == 1 || computer == 5)) {
    result = "Player-1 Won"
    player1_score++;
    console.log("you won")
  }
  else if (player1 == 3 && (computer == 2 || computer == 4)) {
    result = "Player-1 Won"
    player1_score++;
    console.log("you won")
  }
  else if (player1 == 4 && (computer == 2 || computer == 5)) {
    result = "Player-1 Won"
    player1_score++;
    console.log("you won")
  }
  else if (player1 == 5 && (computer == 3 || computer == 1)) {
    result = "Player-1 Won"
    player1_score++;
    console.log("you won")
  }
  else {
    result = "Computer Won"
    computer_score++
    console.log("you lost")
  }

  let result_to_show = document.getElementById("result")
  result_to_show.innerText = `${result}`

  document.getElementById("score").innerText = `Player-1 : ${player1_score}  Computer : ${computer_score}`



  if (player1_score == 3) {
    document.getElementById("winner").innerText = "Player-1 Won"
    disable_images();

  }
  if (computer_score == 3) {
    document.getElementById("winner").innerText = "Computer Won"
    disable_images();

  }



}

function disable_images() {
  document.querySelectorAll("img").forEach(img => {
    img.style.pointerEvents = "none";
    img.style.opacity = "0";
  })
  document.getElementById("restart").style.display = "block"
};


document.querySelector("#restart").addEventListener("click", function () {
  location.reload();
})



//-------------------------------------------------------------------------------------------------------------------


let computer;

document.getElementById("rock").addEventListener("click", function (event) {
  const player1 = event.target.dataset.itemId;
  const itemName = event.target.dataset.itemName;
  console.log("Player 1 :", itemName);
  selected(player1, computer);
});

document.getElementById("paper").addEventListener("click", function (event) {
  const player1 = event.target.dataset.itemId;
  const itemName = event.target.dataset.itemName;
  console.log("Player 1 :", itemName);
  selected(player1, computer);
});

document.getElementById("scissor").addEventListener("click", function (event) {
  const player1 = event.target.dataset.itemId;
  const itemName = event.target.dataset.itemName;
  console.log("Player 1 :", itemName);
  selected(player1, computer);
});

document.getElementById("lizard").addEventListener("click", function (event) {
  const player1 = event.target.dataset.itemId;
  const itemName = event.target.dataset.itemName;
  console.log("Player 1 :", itemName);
  selected(player1, computer);
});

document.getElementById("spock").addEventListener("click", function (event) {
  const player1 = event.target.dataset.itemId;
  const itemName = event.target.dataset.itemName;
  console.log("Player 1 :", itemName);
  selected(player1, computer);
});

//-------------------------------------------------------------------------------------------------------------------------
