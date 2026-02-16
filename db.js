const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'nodeuser',
    password: 'dinu',
    database: 'userdb'
});

db.connect(err => {
    if (err) {
        console.error('Database connection failed:', err.message || err.code || err);
        // Common fixes: 1) Start MySQL service  2) Create DB: CREATE DATABASE userdb;
        // 3) Create user: CREATE USER 'nodeuser'@'localhost' IDENTIFIED BY 'dinu'; GRANT ALL ON userdb.* TO 'nodeuser'@'localhost';
        return;
    }
    console.log('Database connected successfully');
});

module.exports = db;


