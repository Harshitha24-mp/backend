import express from 'express';
import dotenv from 'dotenv';

dotenv.config();
const app = express();
const port = 4000;

app.get('/', (req, res) => {
    res.send("Hi")
})

app.get('/twitter', (req, res) => {
    res.send("Hello")
})
app.listen(process.env.PORT , () => {
    console.log(`backend is listening in the port ${process.env.PORT}`)
})
