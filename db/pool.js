import pg from "pg";
const { Pool } = pg;

const isLocal = process.env.DATABASE_URL?.includes("localhost");

export default new Pool ({
    connectionString: process.env.DATABASE_URL,
    ssl: isLocal ? false : {rejectUnauthorized: false},
});