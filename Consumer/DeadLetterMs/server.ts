/**
 * Handler for recieving infoLogs
 * 1 ) extract msg , logType
 */

import { rabbitMQ } from "./config";
import { Consumer } from "./consumer";

async function bootstrap() : Promise<void> {
  const deadLetterConsumer = new Consumer()
  await deadLetterConsumer.startingDeadLetterMS(rabbitMQ.prefetchCount)
}

bootstrap()