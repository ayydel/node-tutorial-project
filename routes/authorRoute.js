import { Router } from "express";
import { getAuthorById, getAuthors } from "../controllers/authorController.js";

export const authorRoute = Router();

authorRoute.get("/", getAuthors);

authorRoute.get("/:authorId", getAuthorById);
