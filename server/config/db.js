
const mysql = require("mysql2");
require("dotenv").config({ path: require("path").join(__dirname, "../../.env") });

const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: Number(process.env.DB_PORT),
    ssl: {
        minVersion: "TLSv1.2",
        rejectUnauthorized: true
    }
});

db.connect((err) => {
    if (err) {
        console.error("MySQL connection failed:", err.message);
        return;
    }

    console.log("TiDB Cloud Database Connected Successfully!");
});

module.exports = db;
