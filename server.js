
const express = require("express");

const app = express();

const PORT = 3000;

app.use(express.json());

// Home Page
app.get("/", (req, res) => {
    res.send("Student Registration Server is Running!");
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
