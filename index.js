import express from "express";
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { authorRoute } from "./routes/authorRoute.js";
import { newMessageRoute } from "./routes/new.js";
import { messagesRoute } from "./routes/messagesRoute.js";

const app = express();
const port = process.env.PORT || 8080;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const assetsPath = path.join(__dirname, "public");
// this is important in order to load the .env variables inside this file
if (fs.existsSync(".env")) {
  process.loadEnvFile();
} else {
  console.log(
    "No local .env file found. Reading production dashboard variables instead.",
  );
}

const videoUrl = process.env.VIDEO_URL;

app.set("view engine", "ejs");

app.use((req, res, next) => {
  const date = new Date();
  console.log(date.toDateString());
  next();
});

app.use(express.urlencoded({ extended: true }));
app.use(express.static(assetsPath));
app.use("/allAuthors", authorRoute);
app.use("/new", newMessageRoute);
app.use("/allMessages", messagesRoute);

app.get("/", (req, res) => {
  res.render("index", {
    title: "Homepage",
    url: `${videoUrl}`,
  });
});

app.get("/about", (req, res) => {
  res.render("about", { title: "About page" });
});

app.get("/contact", (req, res) => {
  res.render("contact-me", { title: "Contact page" });
});

app.use((req, res) => {
  res.status(404).render("404", { title: "404 page" });
});

app.use((err, req, res, next) => {
  console.log(err);
  res.status(err.statusCode || 500).send(err.message);
});

app.listen(port, () => {
  console.log(`listening to port: ${port}`);
});
