import "reflect-metadata";
import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import router from "./infrastructure/routes";
import { initDB } from "./infrastructure/db/data-source";

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use("/api", router);

const PORT = process.env.PORT || 4000;

initDB()
  .then(() => {
    app.listen(PORT, () => console.log(`✅ Server running on ${PORT}`));
  })
  .catch((err) => {
    console.error("DB init error:", err);
    process.exit(1);
  });
