// Getting data from the backend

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

const dict = []

function appendData(data) {
    data.forEach(
        ({id, bloons, roundtime, rbe, cash, blooncounts} = rows) => {
            dict[id] = `${bloons}-${roundtime}-${rbe}-${cash}-${blooncounts}`;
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


// Declaration of variables

const round = getRandomInt(21, 100);
// console.log(round);

let hintcount = 0;
let lives = 3;

const hinttext = ["", "", "", "", ""]

function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}


// Initial setup of the hints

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


// Revealing hints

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


// Handling guessing

document.getElementById("guess-button").addEventListener('click', () => {
    const input = document.getElementById("input");

    if (hintcount == 0) {
        revealHint(1);
        document.getElementById("guess-button").innerHTML = `Guess`;
        return;
    }

    if (input.value == round) {
        input.value = "";

        const blackoverlay = document.getElementById("overlay-black");
        blackoverlay.style = "opacity: 0.5; pointer-events: auto;"

        const winscreen = document.getElementById("winscreen");
        const timer = document.getElementById("winscreen-timer");

        winscreen.style = "animation: fadeIn 0.4s ease-out forwards; pointer-events: auto;"
        timer.innerHTML = `Time: ${timeFormat(time)}<br>You won with ${lives}/3 lives left.`;
        if (lives == 3) {
            timer.innerHTML += ` Nice!`;
        }
    }
    else {
        const redoverlay = document.getElementById('overlay-red');
        redoverlay.classList.remove('animation');
        void redoverlay.offsetWidth; 
        redoverlay.style.opacity = '0.5';
        redoverlay.classList.add('animation');

        input.value = "";
        lives -= 1;

        if (lives == 2) {
            revealHint(2);
            revealHint(3);
            revealHint(4);
        }
        if (lives == 1) {
            revealHint(5);
        }
    }
});


// Hearts visuals + deathscreen

const heartslist = [document.getElementById("heart1"), document.getElementById("heart2"), document.getElementById("heart3")]

function hearts() {
    let index = 0;

    heartslist.forEach(heart => {
        index += 1;
        if (lives >= index) {
            heart.src = "../images/heart.png";
        }
        else {
            heart.src = "../images/empty-heart.png";
        }
    });

    if (lives == 0) {
        const redoverlay = document.getElementById('overlay-red');
        redoverlay.style = "animation: fadeIn 0.4s ease-out forwards;"

        const YOUDIED = document.getElementById("YOUDIED");
        YOUDIED.style = "animation: fadeIn 0.4s ease-out forwards; width: 75%; max-width: 500px; height: 50%; margin-inline: auto; visibility: visible; height: auto; max-height: 50%; flex-shrink: 0;";

        const deathscreen = document.getElementById("deathscreen");
        deathscreen.style = "animation: fadeIn 0.8s ease-out forwards; pointer-events: auto;";

        const deathscreenround = document.getElementById("deathscreen-round");
        deathscreenround.innerHTML = `<strong>The correct round was: ${round}</strong>`;
    }
}

const intervalId = setInterval(hearts, 1);


// Information buttons

const infopanel = document.getElementById("info-panel");
const button1 = document.getElementById("info-button");
const button2 = document.getElementById("info-button-close");

button1.addEventListener('click', () => {
    const infopanel = document.getElementById("info-panel");

    infopanel.style = "opacity: 100; pointer-events: auto;";
});

button2.addEventListener('click', () => {
    infopanel.style = "opacity: 0; pointer-events: none;";
});


// Timer

let time = 0;

function timeFormat(time) {
    let seconds = Math.floor(time % 60);
    let minutes = Math.floor((time % 3600) / 60);
    let hours = Math.floor(time / 3600);

    if (hours >= 1) {
        return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    }
    else {
        return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    }
}

setInterval(() => {
    if (hintcount > 0) {
        time += 1;
    }
}, 1000);
