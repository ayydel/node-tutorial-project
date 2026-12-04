import { validationResult, matchedData } from "express-validator";
import * as db from "../db/queries.js";
import { CustomNotFoundError } from "../errors/CustomNotFoundError.js";

async function getMessages(req, res) {
  const messages = await db.getAllMessages();
  res.render("allMessages", { messages });
}

async function findMessageById(req, res, next) {
  const { messageId } = req.params;
  const [message] = await db.getMessageById(messageId);
  console.log(message);
  try {
    if (!message) {
      throw new CustomNotFoundError("message not found!");
    }
    res.render("messageDetails", {
      userName: message.username,
      messageDetail: message.detail,
      messageDate: message.added,
      messageId: message.id,
    });
  } catch (err) {
    next(err);
  }
}

 async function insertMessage(req, res) {
  const errors = validationResult(req)
  if(!errors.isEmpty()) {
    return res.status(404).render("form", {
      title: "Message form",
      errors: errors.array(),
    }) 
  }
  try {
    const { userName, userText, messageDetail } = matchedData(req);

    await db.insertMessage(userName, userText, messageDetail);
    res.redirect("/allMessages");
  } catch (err) {
    console.log(err)
    res.status(404).send(`Error sending the message: ${err}`);
  }
}

export {
  getMessages,
  findMessageById,
  insertMessage,
}
