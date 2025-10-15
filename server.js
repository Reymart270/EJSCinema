const express = require("express");
const app = express();
const path = require("path");

// Serve static files
app.use(express.static((__dirname, "static")));

// Setup EJS
app.set("views", path.resolve(__dirname, "views")); // Use path.resolve for absolute path
app.set("view engine", "ejs");

// Example route
app.get("/", (req, res) => {
    res.render("index"); // Make sure views/index.ejs exists
});
app.get("/movies", (req, res) => {
    res.render("movies");
});
app.get("/theaters", (req, res) => {
    res.render("theaters");
});
app.get("/form", (req, res) => {
    res.render("form");
});
// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});