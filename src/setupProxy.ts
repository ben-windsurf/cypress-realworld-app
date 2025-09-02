const createProxyMiddleware = require("http-proxy-middleware");
import { Application } from "express";
require("dotenv").config();

export default function setupProxy(app: Application): void {
  app.use(
    createProxyMiddleware(["/login", "/callback", "/logout", "/checkAuth", "graphql"], {
      target: `http://localhost:${process.env.BACKEND_PORT}`,
      changeOrigin: true,
      logLevel: "debug",
    })
  );
}
