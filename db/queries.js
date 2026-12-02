import pool from "./pool.js";

async function getAllAuthors(){
    const { rows } = await pool.query("SELECT * FROM usernames")
    return rows;
}

async function getAllMessages() {
    const { rows } = await pool.query("SELECT * FROM messages")
    return rows;
}

async function getAuthorById(authorId) {
  const { rows } = await pool.query("SELECT * FROM usernames WHERE id = $1", [authorId])
  return rows;
};

async function getMessageById(messageId) {
  const { rows } = await pool.query("SELECT * FROM messages WHERE id = $1", [messageId])
  return rows;
}

async function insertMessage(user, message, detail) {
    await pool.query("INSERT INTO messages (username, message, detail) VALUES ($1, $2, $3)", [user, message, detail]);
};

export {
    getAllAuthors,
    getAllMessages,
    getAuthorById,
    getMessageById,
    insertMessage,
}