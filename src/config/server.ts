import express, { Application } from "express";
import cors from "cors";
import * as productsRoutes from "../domain/products/products.router";
import * as usersRoutes from "../domain/users/users.router";
import * as authRoutes from "../domain/auth/auth.router";
import { dbConnection } from "../db/mongo/config";

export class Server {
  private app: Application;
  private port: string;
  private apiPaths = {
    products: "/api/products",
    users: "/api/users",
    auth: "/api/login",
  };

  constructor() {
    this.app = express();
    this.port = process.env.PORT || "8000";
    this.contectarDB();
    this.middlewares();
    this.routes();
  }

  private async contectarDB() {
    await dbConnection();
  }

  private middlewares() {
    this.app.use(cors());
    this.app.use(express.json());
    this.app.use(express.static("public"));
  }

  private routes() {
    this.app.use(this.apiPaths.products, productsRoutes.default);
    this.app.use(this.apiPaths.users, usersRoutes.default);
    this.app.use(this.apiPaths.auth, authRoutes.default);
  }

  listen() {
    this.app.listen(this.port, () => {
      console.log(`listening at port ${this.port}`);
    });
  }
}
