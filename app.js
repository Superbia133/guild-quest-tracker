const express = require("express");
const sqlite3 = require("sqlite3").verbose();

const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.set("view engine", "ejs");

const db = new sqlite3.Database("./guild.db", (err) => {
  if (err) {
    console.error(err.message);
  } else {
    console.log("Connected to Guild Database.");
  }
});

db.run(`
CREATE TABLE IF NOT EXISTS members (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    member_class TEXT NOT NULL,
    rank TEXT NOT NULL,
    level INTEGER NOT NULL
)
`);

db.run(`
CREATE TABLE IF NOT EXISTS quests (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    monster TEXT NOT NULL,
    difficulty TEXT NOT NULL,
    reward INTEGER NOT NULL,
    assigned_member TEXT,
    status TEXT DEFAULT 'Active'
)
`);

app.get("/", (req, res) => {
  res.render("index");
});

app.get("/members", (req, res) => {
  db.all("SELECT * FROM members", [], (err, rows) => {
    if (err) {
      console.error(err.message);
      return res.send("Error loading members.");
    }

    res.render("members", { members: rows });
  });
});

app.post("/members/add", (req, res) => {
  const { name, memberClass, rank, level } = req.body;

  db.run(
    "INSERT INTO members (name, member_class, rank, level) VALUES (?, ?, ?, ?)",
    [name, memberClass, rank, level],
    (err) => {
      if (err) {
        console.error(err.message);
      }

      res.redirect("/members");
    }
  );
});

app.get("/members/delete/:id", (req, res) => {
  db.run("DELETE FROM members WHERE id = ?", [req.params.id], (err) => {
    if (err) {
      console.error(err.message);
    }

    res.redirect("/members");
  });
});

app.get("/quests", (req, res) => {
  db.all("SELECT * FROM quests", [], (err, questRows) => {
    if (err) {
      console.error(err.message);
      return res.send("Error loading quests.");
    }

    db.all("SELECT * FROM members", [], (err, memberRows) => {
      if (err) {
        console.error(err.message);
        return res.send("Error loading members.");
      }

      res.render("quests", {
        quests: questRows,
        members: memberRows,
      });
    });
  });
});

app.post("/quests/add", (req, res) => {
  const { title, monster, difficulty, reward, assigned_member } = req.body;

  db.run(
    `
    INSERT INTO quests 
    (title, monster, difficulty, reward, assigned_member)
    VALUES (?, ?, ?, ?, ?)
    `,
    [title, monster, difficulty, reward, assigned_member],
    (err) => {
      if (err) {
        console.error(err.message);
      }

      res.redirect("/quests");
    }
  );
});

app.get("/quests/complete/:id", (req, res) => {
  db.run("UPDATE quests SET status = 'Completed' WHERE id = ?", [req.params.id], () => {
    res.redirect("/quests");
  });
});

app.get("/quests/active/:id", (req, res) => {
  db.run("UPDATE quests SET status = 'Active' WHERE id = ?", [req.params.id], () => {
    res.redirect("/quests");
  });
});

app.get("/quests/delete/:id", (req, res) => {
  db.run("DELETE FROM quests WHERE id = ?", [req.params.id], () => {
    res.redirect("/quests");
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});