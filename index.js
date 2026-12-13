const sqlite3 = require("sqlite3").verbose();
const db = new sqlite3.Database("database/data_source.db");

const spawn = require("child_process").spawn;
// you can add arguments with spawn('python',["path/to/script.py", arg1, arg2, ...])
const pythonProcess = spawn("py", ["database_manager.py"]);


// Insert additional backend js above the express server configuration

const express = require("express");
const path = require("path");
const app = express();

app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));

app.post("/submit", (req, res) => {
    const { username, score } = req.body;

    db.run(
        "INSERT INTO upgradeleaderboard (username, score) VALUES (?, ?)",
        [username, score],
        function (err) {
            if (err) {
                console.error("error:", err.message);
                return res.status(500).json({ message: "Score did not save." });
            }
            res.json({ message: `Score saved` });
        }
    );
});

app.get("/", function (req, res) {
    res.sendFile(path.join(__dirname, "public/html/home.html"));
});

app.listen(5000, () =>
    console.log(
        "Server is running on Port 8888, visit http://localhost:5000/html/home.html or http://127.0.0.1:5000/html/home.html to access your website",
    ),
);
