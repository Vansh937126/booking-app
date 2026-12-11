import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import connectDB from './configs/db.js';
import {clerkMiddleware}  from '@clerk/express'
import {inngest,functions} from './inngest/index.js'
import {serve} from 'inngest/express'
const app=express();
const port=3000;
await connectDB();
//middleware
app.use(express.json())
app.use(cors());
app.use(clerkMiddleware())
app.get('/',(req,res)=>res.send('server is runnihg '))
app.use('/api/inngest',serve({client:inngest,functions}))
app.listen(port,()=>console.log(`server is listening on port http://localhost:${port}`));
