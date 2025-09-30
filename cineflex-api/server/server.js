const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

// Sample Data
let movies = [
  { id: 1, title: "Inception", genre: "Sci-Fi" },
  { id: 2, title: "Titanic", genre: "Romance" }
];

let users = [
  { id: 1, name: "Alice", email: "alice@example.com", password: "1234" }
];

let tickets = [];


app.get("/", (req, res) => {
  res.status(200).send("CineFlex API is running");
});

// 🎬 Movies API
app.get("/movies", (req, res) => {
  res.status(200).json(movies);
});

app.get("/movies/:id", (req, res) => {
  const movie = movies.find(m => m.id == req.params.id);
  if (!movie) return res.status(404).json({ error: "Movie not found" });
  res.status(200).json(movie);
});

// BUG: Should return 201 but returns 200
app.post("/movies", (req, res) => {
  const movie = { id: movies.length + 1, ...req.body };
  movies.push(movie);
  res.status(200).json(movie); // BUG: should be 201
});

app.put("/movies/:id", (req, res) => {
  const movie = movies.find(m => m.id == req.params.id);
  if (!movie) return res.status(404).json({ error: "Movie not found" });
  movie.title = req.body.title || movie.title;
  movie.genre = req.body.genre || movie.genre;
  res.status(200).json(movie);
});

app.delete("/movies/:id", (req, res) => {
  movies = movies.filter(m => m.id != req.params.id);
  res.status(204).send();
});

// 👤 Users API
app.post("/users", (req, res) => {
  const { name, email, password } = req.body;
  if (!email) return res.status(400).json({ error: "Email required" });

  const user = { id: users.length + 1, name, email, password };
  users.push(user);
  res.status(201).json(user);
});

// BUG: Wrong password still returns 200
app.post("/login", (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email);
  if (!user) return res.status(404).json({ error: "User not found" });

  if (user.password !== password) {
    return res.status(200).json({ message: "Login successful (BUG)" });
  }

  res.status(200).json({ message: "Login successful" });
});

app.get("/users/:id", (req, res) => {
  const user = users.find(u => u.id == req.params.id);
  if (!user) return res.status(404).json({ error: "User not found" });
  res.status(200).json(user);
});

// 🎟️ Tickets API
app.post("/tickets", (req, res) => {
  const { userId, movieId } = req.body;
  const movie = movies.find(m => m.id == movieId);
  const user = users.find(u => u.id == userId);

  if (!movie || !user) {
    return res.status(404).json({ error: "Invalid movie or user" });
  }

  const ticket = { id: tickets.length + 1, userId, movieId, status: "Booked" };
  tickets.push(ticket);
  res.status(201).json(ticket);
});

app.get("/tickets/:id", (req, res) => {
  const ticket = tickets.find(t => t.id == req.params.id);
  if (!ticket) return res.status(404).json({ error: "Ticket not found" });
  res.status(200).json(ticket);
});

app.put("/tickets/:id", (req, res) => {
  const ticket = tickets.find(t => t.id == req.params.id);
  if (!ticket) return res.status(404).json({ error: "Ticket not found" });
  ticket.status = "Cancelled";
  res.status(200).json(ticket);
});

// BUG: Sometimes return 500
app.delete("/tickets/:id", (req, res) => {
  const random = Math.random();
  if (random < 0.3) {
    return res.status(500).json({ error: "Random deletion failure (BUG)" });
  }
  tickets = tickets.filter(t => t.id != req.params.id);
  res.status(204).send();
});

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`CineFlex API running at http://localhost:${PORT}`);
});
