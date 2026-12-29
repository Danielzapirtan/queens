const container = document.querySelector(".container");
const n = 5;
const donsole = document.createElement("div");
container.appendChild(donsole);

let l;

function solved(k) {
    for (let i = 0; i < k; i++) {
        for (let j = 0; j < k; j++) {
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
    return true;
}

const thinking = document.createElement("div");
container.appendChild(thinking);

function render() {
    container.innerHTML = ``;
    for (let i = 0; i < n; i++) {
        const row = document.createElement("div");
        row.classList.add("row");
        for (let j = 0; j < 8; j++) {
            const cell = document.createElement("div");
            cell.classList.add("cell");
            cell.innerHTML = l[i] === j ? `Q` : ` `;
            row.appendChild(cell);
        }
        container.appendChild(row);
    }
}

function next(i){
    for (l[i] = 0; l[i] < n; l[i]++) {
        if (solved(i + 1)) {
            if (i >= n)
                render();
            else
                next(i + 1);
        }
    }
}

function init(n) {
    l = [];
    for (let i = 0; i < n; i++)
        l.append(i);
    next(0);
}

init(n);

