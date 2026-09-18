import * as db from "../db.js";
import { CustomNotFoundError } from "../errors/CustomNotFoundError.js";

async function getAuthorById(req, res, next) {
  const { authorId } = req.params;

  const author = await db.getAuthorById(Number(authorId));

  try {
    if (!author) {
      throw new CustomNotFoundError("Author not found!");
    }
    res.render("authors", {
      authorName: author.name,
      authorId: authorId,
      authorBook: author.book,
      bookDetails: author.details,
    });
  } catch (err) {
    next(err);
  }
}

export default getAuthorById;
