import express, { Request, Response } from "express";
import { Producer } from './producer';

const app = express();
const PORT = 3000;

app.use(express.json()); // parse JSON bodies

app.get("/", (req: Request, res: Response) => {
  res.json({ message: "Hello from Express + TypeScript! [Log Service]"});
});

app.listen(PORT, () => {
  console.log(`Express server listening on http://localhost:${PORT}`);
});


/**
 * Handler for Produce the message
 */

// 1 ) Make intance of Producer 
// 2 ) Publish a message

const producer = new Producer()

app.post('/sendLog' , async (req : Request , res : Response)=>{

    const { msg , logType } = req.body as any

    await producer.publishMessage(logType , msg)
    res.send()
})