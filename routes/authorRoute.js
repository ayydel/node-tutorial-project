import { Router } from "express";
import getAuthorById from "../controllers/authorController.js";

export const authorRoute = Router();

authorRoute.get("/", (req, res) => {
  res.render("authors", { title: "Authors page" });
});

authorRoute.get("/:authorId", getAuthorById);
