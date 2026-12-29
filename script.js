const container = document.querySelector(".container");
const n = 8;

let l;

function solved() {
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < 8; j++) {
            if (j !== i) {
                if (l[j] === l[i])
                    return false;
                if (l[j] + j === l[i] + i)
                    return false;
                if (l[j] + i === l[i] + j)
                    return false;
            }
        }
    }
}

function solveFirst() {
    while (!solved()) {
        next(n);
    }
}

function init(n) {
    l = [];
    for (let i = 0; i < n; i++) {
        l.push(i);
    }
    solveFirst();
}

function next(n){
    i = n - 1;
    while (i > 0) {
        if (l[i] < n - 1) {
            l[i]++;
            solveFirst();
            return;
        }
        l[i] = 0;
        for (j = i + 1; j < n; j++)
            l[j] = j - i - 1;
        i--;
    }
    init(n);
    solveFirst();
}

function render(l) {
    container.innerHTML = ``;
    for (let i = 0; i < n; i++) {
        const row = document.createElement("div");
        row.classList.add("row");
        for (let j = 0; j < 8; j++) {
            const cell = document.createElement("div");
            cell.classList.add("cell");
            cell.innerHTML = l[i] === j ? `\u2654` : ``;
            row.appendChild(cell);
        }
        container.appendChild(row);
    }
}

init();
render();

const nextEl = document.querySelector(".nextEl");
nextEl.addEventListener("click", (event) => {
    event.preventDefault();
    next(n);
    render();
});

