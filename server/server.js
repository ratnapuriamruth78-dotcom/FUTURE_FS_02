
const express = require("express");
const cors = require("cors");
const path = require("path");

require("dotenv").config({ path: "../.env" });

const app = express();

app.use(cors());
app.use(express.json());

// Connect frontend files
app.use(express.static(path.join(__dirname, "../public")));

// Register the leads API
app.use("/api/leads", require("./routes/leads"));

require("./config/db");

app.get("/", (req, res) => {
    res.send("CRM Backend Server is Running!");
});

app.get("/test", (req, res) => {
    res.send("Test route is working!");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
