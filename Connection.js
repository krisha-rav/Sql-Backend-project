const mysql = require("mysql2");

const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "krisha"
})

connection.connect((err) =>{
     if(err) {
        console.log("Database Connection Failed");
        console.log(err);
    } else {
        console.log("mysql Connected Successfully");
    }
})

module.exports = connection;