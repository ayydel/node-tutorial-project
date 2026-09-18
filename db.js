const authors = [
  { id: 1, name: "Bryan", book: "Three Blind Mice" },
  { id: 2, name: "Christian", book: "Little Red Riding Hood" },
  { id: 3, name: "Jason", book: "The Three Little Pigs" },
];
const messages = [
  {
    id: "1",
    text: "Hi there!",
    user: "Amando",
    detail: "Hi, brother! are you studying?",
    added: new Date(),
  },
  {
    id: "2",
    text: "Hello World!",
    user: "Charles",
    detail: "Hello, everyone! I am awesome",
    added: new Date(),
  },
];

async function getAuthorById(authorId) {
  return authors.find((author) => author.id === authorId);
}

async function getMessageById(messageId) {
  return messages.find((message) => message.id === messageId);
}

export { getAuthorById, getMessageById, messages };
