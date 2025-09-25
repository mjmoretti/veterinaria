import express, { Application } from "express";
import router from "./routes/indexRouter";
import cors from "cors"
import morgan from "morgan"

const server: Application = express();
server.use(express.json())
server.use(cors())
server.use(morgan("dev"))
server.use(router)
export default server;
