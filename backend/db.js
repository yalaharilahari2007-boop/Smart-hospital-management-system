const mysql = require("mysql2");

const connection = mysql.createConnection({
  host: "localhost",
  database: "hospital"
});

connection.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err);
  } else {
    console.log("Connected to MySQL Database");
  }
});

module.exports = connection;