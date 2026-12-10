
const dict = []

fetch("../json/leaderboardData.json")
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
    let index = 0;

    data.forEach(({id, username, score} = rows) => {
        dict[index] = `${username}-${score}`;
        index++;
    });

    // console.log(dict);

    updateLeaderboard();
}

if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
        navigator.serviceWorker.register("../js/serviceworker.js").then((res) => console.log("service worker registered")).catch((err) => console.log("service worker not registered", err));
    });
}


const input = document.getElementById("searchbar");

input.addEventListener("input", (event) => {
    updateLeaderboard();
});

function updateLeaderboard() {
    let string = "";
    let index = 0;

    for (let i = 0; i < dict.length; i++) {
        const values = dict[i].split("-");

        if (values[0].toLowerCase().includes(input.value.toLowerCase()) && index < 50) {
            string += `
                <div class="leaderboard-panel">
                <p><strong>${i + 1}. ${values[0]}</strong><br>Time: ${timeFormat(parseInt(values[1]))}</p>
                </div>
            `;

            index++;
        }
    }

    document.getElementById("leaderboard").innerHTML = string;
}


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