const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "bzp3aszjuesetg1lqubw-mysql.services.clever-cloud.com",
    user: "u4gfvcq5z2wdhegh",
    password: "at3kqYIzSt80hmsBB9ZI",
    database: "bzp3aszjuesetg1lqubw"
});

db.connect((err) => {
    if (err) {
        console.error("❌ Database connection failed:", err);
    } else {
        console.log("✅ Database connected successfully");
    }
});

module.exports = db;
