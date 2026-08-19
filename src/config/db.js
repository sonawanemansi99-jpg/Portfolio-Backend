// import mysql from "mysql2/promise";
// import dotenv from "dotenv";

// dotenv.config();

// const db = mysql.createPool({
//   host: process.env.DB_HOST || "localhost",
//   user: process.env.DB_USER || "root",
//   password: process.env.DB_PASSWORD || "admin2324",
//   database: process.env.DB_NAME || "portfolio_db",
//   waitForConnections: true,
//   connectionLimit: 10,
//   queueLimit: 0
// });

// export default db;

import mysql from "mysql2/promise";

const db = mysql.createPool({

    host: "localhost",
    user: "root",
    password: "admin2324",
    database: "portfolio_db",

    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0

});

export default db;