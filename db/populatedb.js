import pg from "pg";
const { Client } = pg;

const SQL = `
    CREATE TABLE IF NOT EXISTS usernames (
    id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    username VARCHAR (200),
    book VARCHAR (250),
    details VARCHAR (250)
    );

    CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    username VARCHAR (200),
    message VARCHAR (200),
    detail VARCHAR (300),
    added TIMESTAMPTZ DEFAULT NOW()
    );

    INSERT INTO usernames (username, book, details)
    VALUES ('Bryan', 'Three Blind Mice', 'Some details of the book here'),
    ('Christian', 'Little Red Riding Hood', 'Some details of the book here'),
    ('Jason', 'The Three Little Pigs', 'Some details of the book here');

    INSERT INTO messages (username, message, detail, added) 
    VALUES ('Armando', 'Hi, there!', 'Hi, brother! are you studying?', '2026-05-01'),
    ('Charles', 'Hello World!', 'Hello, everyone! I am awesome', '2026-10-10');
  
`;



async function main() {
    const isLocal = process.env.DATABASE_URL?.includes("localhost");
    const connectionString = process.argv[2] || process.env.DATABASE_URL;

    console.log('sending data...')
    const client = new Client({
    connectionString,
    ssl: isLocal ? false : { rejectUnauthorized: false},
    });

    try {
        await client.connect();
        await client.query(SQL);
    } catch(err) {
        console.log(err)
    } finally {
        await client.end();
        console.log('db populated');
    }
}    

main();