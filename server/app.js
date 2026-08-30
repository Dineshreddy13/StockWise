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
const allowedOrigins = CLIENT_URL ? CLIENT_URL.split(",").map(url => url.trim()) : [];

app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    
    if (allowedOrigins.indexOf(origin) !== -1 || allowedOrigins.includes('*')) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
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