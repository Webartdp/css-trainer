import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Віддаємо статичні файли
app.use(express.static(path.join(__dirname, "public")));

// Віддаємо JSON-модулі
app.get("/modules/:file", (req, res) => {
  res.sendFile(path.join(__dirname, "modules", req.params.file));
});

// Підключаємося до сокета (process.env.PORT = шлях до нього)
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`✅ CSS Trainer запущено. PORT/SOCKET: ${PORT}`);
});