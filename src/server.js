import app from "./app.js";
import connectDB from "./config/db.js";
import serverConfig from "./config/server-config.js";
import colors from "colors";

await connectDB(serverConfig.MONGO_URL);

app.listen(serverConfig.PORT, () => {
  console.log(
    `Server started on PORT: ${serverConfig.PORT} (${serverConfig.NODE_ENV})`
      .brightGreen,
  );
});
