import dotenv from "dotenv";

dotenv.config();

const serverConfig = {
  PORT: process.env.PORT,
  MONGO_URL: process.env.MONGO_URL + process.env.DB_NAME,
  NODE_ENV: process.env.NODE_ENV,
  JWT_SECRET: process.env.JWT_SECRET,
  SESSION_SECRET: process.env.SESSION_SECRET,
  GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID,
  GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET,
  CALLBACK_URL: process.env.CALLBACK_URL,
};

export default serverConfig;
