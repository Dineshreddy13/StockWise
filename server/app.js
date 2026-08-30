import express from "express"
import { PORT, CLIENT_URL } from "./config/env.js";
import authRouter from "./routes/auth.routes.js";
import userRouter from "./routes/user.routes.js";
import stockRouter from "./routes/stock.routes.js";
import connectToDatabase from "./database/mongodb.js";
import errorMiddleWare from "./middleware/error.middleware.js";
import watchlistRouter from "./routes/watchlist.routes.js";
import cors from "cors";
import "./config/redis.js"; // Initialize Redis connection on startup

const app = express();
app.use(cors({
  origin: CLIENT_URL,
  credentials: true
}));
app.use(express.json())

app.use("/api/v1/auth", authRouter);
app.use("/api/v1/users", userRouter);
app.use("/api/v1/stocks", stockRouter);
app.use("/api/v1/watchlist", watchlistRouter);



app.use(errorMiddleWare);

app.listen(PORT, async () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  await connectToDatabase();
})

export default app;