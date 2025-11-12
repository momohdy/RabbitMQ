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
      durable: true
    })
  }

  private async bindQueue (queueName: string,bindingKey : string): Promise<void> {
    await this.channel?.bindQueue(
      queueName,
      rabbitMQ.exchangeName,
      bindingKey
    )
  }

  public async startingDeadLetterMS (prefetchCount : number = 1): Promise<void> {
    if (!this.channel) {
      await this.createChannel()
    }
    await this.assertExchange()
    await this.assertQueue(rabbitMQ.queueName)
    await this.bindQueue(rabbitMQ.queueName, rabbitMQ.routingKey)
    // set consumer prefetch to 1
    await this.setPrefetch(prefetchCount)
    console.log('Starting Dead Letter...')
    this.channel!.consume(rabbitMQ.queueName, this.onSuccessConsume.bind(this))
  }

  private async onSuccessConsume (msg: ConsumeMessage | null): Promise<void> {
    if (!msg) {
      console.log('Null message [consumer cancelled]')
      return
    }

    const text = msg.content.toString() // buffer -> string
    console.log(JSON.parse(text))
    // simulate long processing
    await new Promise(r => setTimeout(r, 2000));
    this.channel!.reject(msg, true)
  }

  private async setPrefetch (count: number): Promise<void> {
    await this.channel!.prefetch(count)
  }
}