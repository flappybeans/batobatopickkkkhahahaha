const players = [
  {
    player: "Player 1",
    weapon: null
  },
  {
    player: "Player 2",
    weapon: null
  }
];

const player1 = document.querySelector("#player1");
const player2 = document.querySelector("#player2");
const weapons = document.querySelectorAll(".weapon");

function pick(player, weapon, clickedButton) {
  players[player - 1].weapon = weapon;

  console.log(`Player ${player} picked ${weapon}!`);
  if (player === "1") {
    player1.textContent = `PLAYER 1: ${weapon.toUpperCase()}`;
  }

  if (player === "2") {
    player2.textContent = `PLAYER 2: ${weapon.toUpperCase()}`;
  }

  weapons.forEach(button => {
    if (button.dataset.player === player) {
      button.disabled = true;
    }
  });

  clickedButton.classList.add("selected");

  if (players[0].weapon !== null && players[1].weapon !== null) {
    fight();
  }
}

weapons.forEach(button => {
  button.addEventListener("click", () => {
    pick(button.dataset.player, button.dataset.weapon, button);
  });
});

function fight() {
  const p1 = players[0].weapon;
  const p2 = players[1].weapon;

  if (p1 === p2) {
    console.log("DRAW!");
    showWinner("DRAW!!");
    winhaha();
  } else if (
    (p1 === "rock" && p2 === "scissors") ||
    (p1 === "paper" && p2 === "rock") ||
    (p1 === "scissors" && p2 === "paper")
  ) {
    console.log("Player 1 WINS!");
    showWinner("PLAYER 1", " WINS!!");
    winhaha();
  } else {
    console.log("Player 2 WINS!");
    showWinner("PLAYER 2", " WINS!!");
    winhaha();
  }

  setTimeout(() => {
    location.reload();
  }, 1500);
}

function winhaha() {
  const fade = document.getElementById("game");
  fade.classList.add("fade");
}

function showWinner(messagep, message) {
  const winner = document.createElement("div");
  winner.classList.add("winner");
  const winmsgp = document.createElement("p");
  winmsgp.textContent = messagep;
  const winmsg = document.createElement("h1");
  winmsg.textContent = message;
  winner.appendChild(winmsgp);
  winner.appendChild(winmsg);
  document.body.appendChild(winner);
}