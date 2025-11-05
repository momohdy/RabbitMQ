/**
 * Handler for recieving infoLogs
 * 1 ) extract msg , logType
 */

import { rabbitMQ } from "./config";
import { Consumer } from "./consumer";

async function bootstrap() : Promise<void> {
  const consumer = new Consumer()
  await consumer.consumeMessages(rabbitMQ.queueNameWarning, rabbitMQ.bindingKeyWarning)
}

bootstrap()