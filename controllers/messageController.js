import * as db from "../db.js";
import { CustomNotFoundError } from "../errors/CustomNotFoundError.js";

async function findMessageById(req, res, next) {
  const { messageId } = req.params;
  const message = await db.getMessageById(messageId);

  try {
    if (!message) {
      throw new CustomNotFoundError("message not found!");
    }
    res.render("messageDetails", {
      userName: message.user,
      messageDetail: message.detail,
      messageDate: message.added,
      messageId: message.id,
    });
  } catch (err) {
    next(err);
  }
}

export default findMessageById;
