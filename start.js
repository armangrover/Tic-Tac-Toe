const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
];


let buttons = document.querySelectorAll(".b");
let turn = "X";

let para = document.querySelector(".para");

para.textContent = "Turn: " + turn;

const checkWinner = () => {
    for (let pattern of winPatterns) {
        let pos1 = buttons[pattern[0]].innerText;
        let pos2 = buttons[pattern[1]].innerText;
        let pos3 = buttons[pattern[2]].innerText;
        if (pos1 != "" && pos2 != "" && pos3 != "") {
            if (pos1 == pos2 && pos2 == pos3)
                return true;
        }
    }
    return false;
};

let totturns = 0;

buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
        if (!checkWinner()) {
            btn.innerText = turn;
            totturns++;
            if (checkWinner()) {
                para.textContent = "Winner: " + turn;
                para.style.color = "##504f47";
                para.style.fontSize = "70px";
                alert("We have a Winnnner!");
            }
            else {
                if (turn == "X")
                    turn = "O";
                else
                    turn = "X";

                para.textContent = "Turn: " + turn;
            }

            if (totturns == 9  && !checkWinner())
            {
                para.textContent = "Draw";
                para.style.color = "##504f47";
                para.style.fontSize = "70px";
                alert("We have a DRAW!");
            }
        }
            btn.disabled = true;
    });
});