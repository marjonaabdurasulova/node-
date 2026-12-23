import "dotenv/config";
import express from "express";
import helmet from "helmet";
import cors from "cors";

const rawPort = Number(process.env.PORT);
if (!rawPort || !process.env.CLIENT_URL) {
    throw new Error("PORT yoki CLIENT_URL .env da noto'g'ri!");
}

const config = Object.freeze({
    port: rawPort,
    clientUrl: process.env.CLIENT_URL,
});

const app = express();

app.set("trust proxy", false);
app.use(helmet());
app.use(cors({ orgin: config.clientUrl }));
app.use(express.json());

app.get("/api/health", (req, res) => {
    res.json({ status: "ok", port: config.port });
});

app.listen(config.port, () =>
console.log(`Ishlayapti: http://localhost:${config.port}`),
);
