import amqp from 'amqplib'
import { rabbitMQ } from './config'
// 1 ) connect with RabitMQ instance
// 2 ) create a channel on this connection
// 3 ) create an Exchange
// 4 ) publish a message to this Exchange with a routing key

export class Producer {
  private channel: amqp.Channel | undefined

  public async createChannel (): Promise<void> {
    const connection = await amqp.connect(rabbitMQ.URL)
    this.channel = await connection.createChannel()
  }

  public async assertExchange (): Promise<void> {
    await this.channel!.assertExchange(rabbitMQ.exchangeName, 'direct', {durable: true})
  }

  public async publishMessage (routingKey: string, message: any): Promise<void> {
    if (!this.channel) {
        await this.createChannel()
    }
    const JsonMSG = JSON.stringify({message , date : new Date()})
    await this.assertExchange()
    this.channel!.publish(rabbitMQ.exchangeName,routingKey,Buffer.from(JsonMSG))
    console.log(`Message ${JsonMSG} published to exchange ${rabbitMQ.exchangeName} with routing key ${routingKey}`)
  }

}
