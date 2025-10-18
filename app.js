let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let count = 0;

let turnX = true;

const winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const resetButtons = () => {
  turnX = true;
  count = 0;
  enableBoxes();
  msgContainer.classList.add("hide");
};

boxes.forEach((box, idx) => {
  box.addEventListener("click", () => {
    count++;
    if (turnX === true) {
      box.innerText = "X";
      turnX = false;
    } else {
      box.innerText = "O";
      box.classList.add("turnO");
      turnX = true;
    }
    box.disabled = true;

    let isWinner = checkWinner();

    if (count === 9 && !isWinner) {
      gameDraw();
    }
  });
});

const gameDraw = () => {
  msg.innerText = `Game was a Draw.`;
  msgContainer.classList.remove("hide");
  disableBoxes();
};

const disableBoxes = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};

const enableBoxes = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
    box.classList.remove("turnO");
  }
};

const showWinner = (winner) => {
  disableBoxes();
  msg.innerText = `Congratulations, Winner is ${winner}`;
  msgContainer.classList.remove("hide");
};

const checkWinner = () => {
  for (pattern of winPatterns) {
    // if (
    //   boxes[pattern[0]].innerText === "X" &&
    //   boxes[pattern[1]].innerText === "X" &&
    //   boxes[pattern[2]].innerText === "X"
    // ) {
    //   console.log("winner A");
    // } else if (
    //   boxes[pattern[0]].innerText === "O" &&
    //   boxes[pattern[1]].innerText === "O" &&
    //   boxes[pattern[2]].innerText === "O"
    // ) {
    //   console.log("winner B");
    // }

    let pos1Val = boxes[pattern[0]].innerText;
    let pos2Val = boxes[pattern[1]].innerText;
    let pos3Val = boxes[pattern[2]].innerText;

    if (pos1Val != "" && pos2Val != "" && pos3Val != "") {
      if (pos1Val === pos2Val && pos2Val === pos3Val) {
        console.log("Winner", pos1Val);
        showWinner(pos1Val);
        return true;
      }
    }
  }
};

newBtn.addEventListener("click", resetButtons);
resetBtn.addEventListener("click", resetButtons);

// boxes[0].addEventListener("click", () => {
//   if (turnX === true) {
//     boxes[0].innerText = "X";
//     boxes[0].setAttribute("disabled", true);
//     turnX = false;
//   } else {
//     boxes[0].innerText = "O";
//     boxes[0].setAttribute("disabled", true);
//     turnX = true;
//   }
// });

// boxes[1].addEventListener("click", () => {
//   if (turnX === true) {
//     boxes[1].innerText = "X";
//     turnX = false;
//   } else {
//     boxes[1].innerText = "O";
//     turnX = true;
//   }
// });
// boxes[2].addEventListener("click", () => {
//   if (turnX === true) {
//     boxes[2].innerText = "X";
//     turnX = false;
//   } else {
//     boxes[2].innerText = "O";
//     turnX = true;
//   }
// });
// boxes[3].addEventListener("click", () => {
//   if (turnX === true) {
//     boxes[3].innerText = "X";
//     turnX = false;
//   } else {
//     boxes[3].innerText = "O";
//     turnX = true;
//   }
// });
// boxes[4].addEventListener("click", () => {
//   if (turnX === true) {
//     boxes[4].innerText = "X";
//     turnX = false;
//   } else {
//     boxes[4].innerText = "O";
//     turnX = true;
//   }
// });
// boxes[5].addEventListener("click", () => {
//   if (turnX === true) {
//     boxes[5].innerText = "X";
//     turnX = false;
//   } else {
//     boxes[5].innerText = "O";
//     turnX = true;
//   }
// });
// boxes[6].addEventListener("click", () => {
//   if (turnX === true) {
//     boxes[6].innerText = "X";
//     turnX = false;
//   } else {
//     boxes[6].innerText = "O";
//     turnX = true;
//   }
// });
// boxes[7].addEventListener("click", () => {
//   if (turnX === true) {
//     boxes[7].innerText = "X";
//     turnX = false;
//   } else {
//     boxes[7].innerText = "O";
//     turnX = true;
//   }
// });
// boxes[8].addEventListener("click", () => {
//   if (turnX === true) {
//     boxes[8].innerText = "X";
//     turnX = false;
//   } else {
//     boxes[8].innerText = "O";
//     turnX = true;
//   }
// });
// console.log(winPatterns);
