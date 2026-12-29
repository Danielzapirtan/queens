const container = document.querySelector(".container");
const n = 8;
const donsole = document.getElementById("donsole");

let l;

function log(msg) {
    donsole.innerHTML = `${msg}`;
}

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

function render(l) {
    container.innerHTML = ``;
    for (let i = 0; i < n; i++) {
        const row = document.createElement("div");
        row.classList.add("row");
        for (let j = 0; j < 8; j++) {
            const cell = document.createElement("div");
            cell.classList.add("cell");
            cell.innerHTML = ((l[i] === j) ? `\u2655` : ` `);
            row.appendChild(cell);
        }
        container.appendChild(row);
    }
}

var ll = 0;
var kount = 0;
function nexta(i) {
    for (l[i] = 0; l[i] < n; l[i]++) {
        if (solved(i + 1)) {
            if (i + 1 >= n) {
                if (kount === ll) {
                    render(l);
                }
                kount++;
            } else {
                nexta(i + 1);
            }
        }
    }
}

const nextEl = document.getElementById("nextEl");

nextEl.addEventListener("click", (event) => {
    event.preventDefault();
    ll++;
    ll %= 92;
    kount = 0;
    log(ll + 1);
    nexta(0);
});

function init() {
    l = [];
    for (let i = 0; i < n; i++)
        l.push(i);
    count = 0;
    nexta(0);
}

init();

