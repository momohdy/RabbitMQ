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
     * for infoMS
     */
    queueNameWarning = "warningQueue",
    bindingKeyWarning = "warning"
};
