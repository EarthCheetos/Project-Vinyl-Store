import mysql from "mysql2/promise";

const db = mysql.createPool({
    host: "db",
    user: "root",
    password: "rootpass",
    database: "vinyl_db",
});

export default db;
