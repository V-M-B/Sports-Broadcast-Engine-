import express from 'express';

const app = express();
const port = 8000;

app.use(express.json());// Middleware to parse JSON request bodies understand the incoming request bodies as JSON, making it easier to work with data sent from clients.

app.get('/',(req,res)=>{
    res.send('Hello from Express server ');
})

app.use('/matches',require('./routes/matches').matchesRouter)


app.listen(port,()=>{
  console.log(`Server is running at https://localhost:${port}`);
})