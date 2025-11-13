import amqp, { ConsumeMessage } from 'amqplib';
import { rabbitMQ } from './config';
//step 1: Connect to the rabbitmq server
//step 2: Create a new channel
//step 3: Create the exchange
//step 4: Create the queue
//step 5: Bind the queue to the exchange
//step 6: Consume messages from the queue

export class Consumer {
  private channel: amqp.Channel | undefined
  private queue: any

  private async createChannel (): Promise<void> {
    const connection = await amqp.connect(rabbitMQ.URL)
    this.channel = await connection.createChannel()
  }

  private async assertExchange (): Promise<void> {
    await this.channel?.assertExchange(rabbitMQ.exchangeName, rabbitMQ.exchangeType, {
      durable: true
    })
  }

  private async assertQueue (queueName: string): Promise<void> {
    this.queue = await this.channel?.assertQueue(queueName, {
      durable: true ,
      arguments : {
        'x-dead-letter-exchange' : rabbitMQ.deadLetterExchangeName ,
        'x-dead-letter-routing-key' : rabbitMQ.deadLetterExchangeRoutingKey ,
        'x-max-length' : rabbitMQ.infoConsumerMaxLength ,
        'x-overflow' : rabbitMQ.infoConsumerOverflow
      }
    })
  }

  private async bindQueue (queueName: string,bindingKey : string): Promise<void> {
    await this.channel?.bindQueue(
      queueName,
      rabbitMQ.exchangeName,
      bindingKey
    )
  }

   public async consumeMessages (queueName: string, bindingKey: string): Promise<void> {
    if (!this.channel) {
      await this.createChannel()
    }
    await this.assertExchange()
    await this.assertQueue(queueName)
    await this.bindQueue(queueName, bindingKey)

    console.log('Starting consumer...')
    await this.channel!.consume(queueName, (msg) => this.onSuccessConsume(msg))
  }

  private async onSuccessConsume (msg: ConsumeMessage | null): Promise<void> {
    if (!msg) {
      console.log('Null message [consumer cancelled]')
      return
    }

    const text = msg.content.toString() // buffer -> string
    console.log(JSON.parse(text))
    this.channel!.ack(msg)
  }
}