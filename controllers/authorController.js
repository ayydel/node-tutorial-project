import * as db from "../db/queries.js";
import { CustomNotFoundError } from "../errors/CustomNotFoundError.js";


async function getAuthors(req, res) {
  const authors = await db.getAllAuthors();
  console.log(authors);
  res.render("allAuthors", { authors });
}

async function getAuthorById(req, res, next) {
  const { authorId } = req.params;

  const [author] = await db.getAuthorById(Number(authorId));

  try {
    if (!author) {
      throw new CustomNotFoundError("Author not found!");
    }
    res.render("authors", {
      authorName: author.username,
      authorId: author.id,
      authorBook: author.book,
      bookDetails: author.details,
    });
  } catch (err) {
    next(err);
  }
}

export {
  getAuthors,
  getAuthorById
}
