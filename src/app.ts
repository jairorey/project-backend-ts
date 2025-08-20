import "dotenv/config";
import { Server } from "./config/server";
const app = new Server();
app.listen();
console.log(process.env);
