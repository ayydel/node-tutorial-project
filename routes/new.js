import { Router } from "express";
import { insertMessage } from "../controllers/messageController.js";

export const newMessageRoute = Router();

newMessageRoute.get("/", (req, res) => {
  res.render("form", { title: "Message form" });
});

newMessageRoute.post("/", insertMessage);
