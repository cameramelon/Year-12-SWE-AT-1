let result = "";
const dict = []

fetch("../json/bloondleData.json")
    .then(function (response) {
        return response.json();
    })
    .then(function (data) {
        appendData(data);
    })
    .catch(function (err) {
        console.log("error: " + err);
    });

function appendData(data) {
    data.forEach(
        ({id, hint1, hint2, hint3, hint4, hint5} = rows) => {
            dict[id] = `${hint1}-${hint2}-${hint3}-${hint4}-${hint5}`;
        },
    );

    setHints();

    // console.log(dict);
}

if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
        navigator.serviceWorker.register("../js/serviceworker.js").then((res) => console.log("service worker registered")).catch((err) => console.log("service worker not registered", err));
    });
}


let round = 0;
const threshold = getRandomInt(1, 4);

if (threshold == 1) {
    round = getRandomInt(21, 39);
}
if (threshold == 2) {
    round = getRandomInt(41, 59);
}
if (threshold == 3) {
    round = getRandomInt(61, 79);
}
if (threshold == 4) {
    round = getRandomInt(81, 99);
}

console.log(round);

let hintcount = 0;

const hinttext = ["", "", "", "", ""]


function setHints() {
    const hints = dict[round].split("-");

    const bloons = hints[0].split(",");
    const uniqueBloons = [...new Set(bloons)];
    const bloonNumbers = hints[4].split(",");

    hinttext[0] = "There are ";
    uniqueBloons.forEach((bloon) => {
        hinttext[0] += `${bloon}s`;

        if (uniqueBloons.indexOf(bloon) < uniqueBloons.length - 2) {
            hinttext[0] += `, `;
        }
        if (uniqueBloons.indexOf(bloon) == uniqueBloons.length - 2) {
            hinttext[0] += ` and `;
        }
        if (uniqueBloons.indexOf(bloon) == uniqueBloons.length - 1) {
            hinttext[0] += `.`;
        }
    });

    // Hint 2 - Round Time
    hinttext[1] = `This round lasts for ${hints[1]} seconds.`;

    // Hint 3 - RBE
    hinttext[2] = `This round contains ${hints[2]} RBE.`;

    // Hint 4 - Cash
    hinttext[3] = `When this round starts, you will have $${hints[3]}.`

    // Hint 5 - Exact Bloon Groups
    let index = 0;

    hinttext[4] = `This round spawns `
    bloonNumbers.forEach((number) => {
        index += 1;
        hinttext[4] += `${number} ${bloons[index - 1]}`;
        if (number > 1) {
            hinttext[4] += `s`;
        }

        if (index <= bloonNumbers.length - 1) {
            hinttext[4] += `, then `;
        }
        if (index == bloonNumbers.length) {
            hinttext[4] += `.`;
        }
    });
}

function revealHint(id) {
    const hint1 = document.getElementById("hint1");
    const hint2 = document.getElementById("hint2");
    const hint3 = document.getElementById("hint3");
    const hint4 = document.getElementById("hint4");
    const hint5 = document.getElementById("hint5");

    const hints = [hint1, hint2, hint3, hint4, hint5];

    if (id <= 5) {
        hints[id - 1].innerHTML = hinttext[id - 1];
        hintcount += 1;
    }
}

function check() {
    const hint1 = document.getElementById("hint1");
    const input = document.getElementById("input");

    if (input.value == round) {
        hint1.innerHTML = "you won yippee this is a placeholder";
        brightness(60);
    }
}

function brightness(brightness) {
    const elements = document.querySelectorAll('*:not(.exclusion)');

    elements.forEach(el => {
        el.style = `filter: brightness(${brightness}%);`;
    });
}

const intervalId = setInterval(check, 1);

const button = document.getElementById("button");

button.addEventListener('click', () => {
    revealHint(hintcount + 1);
});

function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
