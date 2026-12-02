import express, { Request, Response } from 'express';
import { incrementUserCounter } from './lib/libDada';
import cors from "cors"

const app = express();
app.use(cors())

app.get("/pushButton", (req: Request, res: Response) => {
    let counter = incrementUserCounter();

    res.json({counter});
})



app.listen(3000, () => {
    console.log("App is connected under port 3000");
})