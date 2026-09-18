import { Router } from "express";
import { messages } from "../db.js";
import findMessageById from "../controllers/messageController.js";

export const messagesRoute = Router();

messagesRoute.get("/", (req, res) => {
  res.render("allMessages", { messages });
});

messagesRoute.get("/:messageId", findMessageById);
