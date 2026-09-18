import { Router } from "express";
import { messages } from "../db.js";

export const newMessageRoute = Router();

newMessageRoute.get("/", (req, res) => {
  res.render("form", { title: "Message form" });
});

newMessageRoute.post("/", (req, res) => {
  try {
    const userName = req.body.userName;
    const userText = req.body.userText;
    const messageDetail = req.body.messageDetail;

    messages.push({
      id: crypto.randomUUID(),
      text: userText,
      user: userName,
      detail: messageDetail,
      added: new Date(),
    });
    res.redirect("/allMessages");
  } catch (err) {
    res.status(404).send(`Error sending the message: ${err}`);
  }
});
