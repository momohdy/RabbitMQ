export enum rabbitMQ  {
    URL = "amqp://localhost:5672",
    exchangeName = 'dead_letter_exchange',
    exchangeType = 'direct',
    queueName = 'dead_letter_queue',
    routingKey = 'dead_letter_routing_key',
    prefetchCount = 1
};
