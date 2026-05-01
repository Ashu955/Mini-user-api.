const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "Server Running",
        time: new Date().toLocaleString()
    });
});

app.listen(PORT, () => {
    console.log("Server running on port 3000");
});