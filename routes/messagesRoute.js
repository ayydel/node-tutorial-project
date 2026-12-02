import { Router } from "express";
import { findMessageById, getMessages } from "../controllers/messageController.js";

export const messagesRoute = Router();

messagesRoute.get("/", getMessages);

messagesRoute.get("/:messageId", findMessageById);
