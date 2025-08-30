import express from "express";
import "dotenv/config";
import cors from "cors";
import colors from "colors";
import smsRouter from "./src/routes/SMSRoutes.js";

// variables
const app = express();
const PORT = process.env.PORT || 5050;

// middlewares
app.use(
  cors({
    origin: "*", // Allow all origins
    credentials: true,
  })
);
app.use(express.json());

// routes
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "CRVS Server Running...",
  });
});

app.use("/api", smsRouter);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}...`.bgYellow.black);
});
