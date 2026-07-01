import app from "./app";
import { env } from "./config/env";
import { logger } from "./core/logger/logger";

app.listen(env.PORT, () => {
  logger.info(`${env.APP_NAME} started on port ${env.PORT}`);
});
