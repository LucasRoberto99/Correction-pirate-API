import express from "express";
import connectDB from "./config/db";
import pirateRoutes from "./routes/pirateRoutes";
import shipRoutes from "./routes/shipRoutes";
import errorHandler from "./middlewares/errorHandler";

const app = express();

connectDB();

app.use(express.json());

app.use("/api/pirates", pirateRoutes);
app.use("/api/ships", shipRoutes);

app.use(errorHandler);

export default app;
