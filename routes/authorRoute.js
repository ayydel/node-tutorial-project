import { Router } from "express";
import { authors } from "../db.js";
import getAuthorById from "../controllers/authorController.js";

export const authorRoute = Router();

authorRoute.get("/", (req, res) => {
  res.render("allAuthors", { authors });
});

authorRoute.get("/:authorId", getAuthorById);
