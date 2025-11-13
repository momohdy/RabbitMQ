export enum rabbitMQ  {
    URL = "amqp://localhost:5672",
    exchangeName = "logExchange",
    exchangeType = "direct",
    /**
     * for infoMS
     */
    queueNameInfo = "infoQueue",
    bindingKeyInfo = "info",
    /**
     * for DeadLetterMs
     */
    deadLetterExchangeName = "dead_letter_exchange",
    deadLetterExchangeRoutingKey = "dead_letter_routing_key",
    /**
     * for queue capacity
     */
    infoConsumerMaxLength = 3,
    infoConsumerOverflow = "reject-publish"
};
