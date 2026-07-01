import dotenv from "dotenv";

dotenv.config();

export const env = {
  NODE_ENV: process.env.NODE_ENV || "development",
  PORT: process.env.PORT || 5000,
  APP_NAME: process.env.APP_NAME || "SaaS Starter Kit",
};
