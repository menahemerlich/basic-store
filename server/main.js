import express from 'express'
import cors from 'cors'
import data from './products.json' with { type: 'json' }
const app = express()

app.use(cors())
app.use(express.json())

app.get("/data", async(req, res)=>{
    try {
        res.status(200).json(data)
    } catch (error) {
        console.error(error);
    }
    
})

app.listen(3030, ()=>{
    console.log("server runing...");
})