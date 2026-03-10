function showText() {
    const text = document.getElementById("textInput").value;

    if (text === "") {
        alert("入力値が空です。");
    } else {
        result.textContent = text;
    }

    result.classList.toggle("highlight");
}

let colors = ["lightblue", "lightgreen", "lightcoral"];
let index = 0;

function changeColor() {
    document.body.style.backgroundColor = colors[index];

    index++;
    if (index >= colors.length) {
        index = 0;
    }
}

let count = 0;

function addRow() {
    const text = document.getElementById("textInput").value;
    const table = document.getElementById("table");

    const row = table.insertRow();

    const cell1 = row.insertCell(0);
    const cell2 = row.insertCell(1);

    cell1.textContent = text;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "削除";

    deleteButton.onclick = function () {
        row.remove();
        count--;

        if (count < 3) {
            document.getElementById("addButton").style.display = "inline";
        }
    };

    cell2.appendChild(deleteButton);

    count++;

    if (count >= 3) {
        document.getElementById("addButton").style.display = "none";
    }

    if (table.rows.length > 4) {
        table.deleteRow(1);
    }
}

for (let i = 1; i <= 5; i++) {
    console.log(i);
}