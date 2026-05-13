const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const sqlite3 = require("sqlite3").verbose();

const app = express();
app.use(cors());
app.use(express.json());

const SECRET = "enterprise-secret";
const db = new sqlite3.Database("./taskflow.db");

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS users(
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT,
      email TEXT UNIQUE,
      password TEXT
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS tasks(
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      description TEXT,
      priority TEXT,
      status TEXT,
      dueDate TEXT,
      user_id INTEGER
    )
  `);
});


function auth(req, res, next) {
  const header = req.headers.authorization;
  if (!header) return res.status(401).json({ message: "Unauthorized" });

  try {
    const token = header.split(" ")[1];
    req.user = jwt.verify(token, SECRET);
    next();
  } catch {
    return res.status(401).json({ message: "Invalid token" });
  }
}


app.post("/api/auth/register", async (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ message: "Missing fields" });
  }

  const hash = await bcrypt.hash(password, 10);

  db.run(
    "INSERT INTO users(username, email, password) VALUES(?, ?, ?)",
    [username, email, hash],
    function (err) {
      if (err) {
        if (err.message.includes("UNIQUE")) {
          return res.status(400).json({ message: "Email already exists" });
        }
        return res.status(500).json({ message: "DB error" });
      }

      res.json({ success: true });
    }
  );
});


app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;


  if (!email && !password) {
    return res.status(400).json({ message: "Email and password required" });
  }

  if (!email) {
    return res.status(400).json({ message: "Email is required" });
  }

  if (!password) {
    return res.status(400).json({ message: "Password is required" });
  }

  db.get(
    "SELECT * FROM users WHERE email = ?",
    [email],
    async (err, user) => {

      if (!user) {
        return res.status(404).json({ message: "Nincs regisztrált felhasználó!" });
      }

      const ok = await bcrypt.compare(password, user.password);


      if (!ok) {
        return res.status(401).json({ message: "Incorrect password" });
      }

      const token = jwt.sign(
        { id: user.id, username: user.username, email: user.email },
        SECRET,
        { expiresIn: "1d" }
      );

      res.json({ token, user });
    }
  );
});


app.post("/api/auth/delete-user", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password required" });
  }

  db.get(
    "SELECT * FROM users WHERE email = ?",
    [email],
    async (err, user) => {
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      const ok = await bcrypt.compare(password, user.password);

      if (!ok) {
        return res.status(401).json({ message: "Incorrect password" });
      }

      db.run(
        "DELETE FROM tasks WHERE user_id = ?",
        [user.id],
        () => {
          db.run(
            "DELETE FROM users WHERE id = ?",
            [user.id],
            () => {
              res.json({ success: true });
            }
          );
        }
      );
    }
  );
});


app.get("/api/tasks", auth, (req, res) => {
  db.all(
    "SELECT * FROM tasks WHERE user_id = ?",
    [req.user.id],
    (err, rows) => {
      res.json(rows);
    }
  );
});

app.post("/api/tasks", auth, (req, res) => {
  const { title, description, priority, status, dueDate } = req.body;

  db.run(
    `INSERT INTO tasks(title, description, priority, status, dueDate, user_id)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [title, description, priority, status, dueDate, req.user.id],
    function (err) {
      res.json({
        id: this.lastID,
        title,
        description,
        priority,
        status,
        dueDate,
      });
    }
  );
});

app.put("/api/tasks/:id", auth, (req, res) => {
  const { title, description, priority, status, dueDate } = req.body;

  db.run(
    `UPDATE tasks 
     SET title=?, description=?, priority=?, status=?, dueDate=?
     WHERE id=? AND user_id=?`,
    [title, description, priority, status, dueDate, req.params.id, req.user.id],
    function () {
      res.json({ success: true });
    }
  );
});

app.delete("/api/tasks/:id", auth, (req, res) => {
  db.run(
    "DELETE FROM tasks WHERE id=? AND user_id=?",
    [req.params.id, req.user.id],
    () => res.json({ success: true })
  );
});

app.listen(5000, () => {
  console.log("Server running on 5000");
});