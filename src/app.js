import express from "express";
import session from "express-session";
import passport from "./config/passport.js";
import cors from "cors";
import routes from "./routes/index.js";
import morgan from "morgan";

import serverConfig from "./config/server-config.js";
import { errorMiddleware } from "./middlewares/index.js";

const app = express();

app.use(
  session({
    secret: serverConfig.SESSION_SECRET,
    resave: false,
    saveUninitialized: true,
  }),
);

app.use(passport.initialize());
app.use(passport.session());

app.use(morgan("dev"));

app.use(cors());
app.use(express.json());
app.use(errorMiddleware);
app.use("/api", routes);

app.get("/health", (req, res) => {
  res.status(200).send("server is healthy");
});

export default app;
