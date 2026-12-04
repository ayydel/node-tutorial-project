import { Router } from "express";
import { findMessageById, getMessages } from "../controllers/messageController.js";
import { validateMessage } from "../controllers/validators/messageValidator.js";

export const messagesRoute = Router();

messagesRoute.get("/", getMessages);

messagesRoute.get("/:messageId", findMessageById);
