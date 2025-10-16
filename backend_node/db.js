import mysql from "mysql"

export const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "senha",
  database: "quemtemplaca",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});
