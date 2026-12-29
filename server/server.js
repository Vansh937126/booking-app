import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import connectDB from './configs/db.js';
import {clerkMiddleware}  from '@clerk/express'
import {inngest,functions} from './inngest/index.js'
import {serve} from 'inngest/express'
import showRouter from './routes/ShowRoutes.js';
import bookingrouter from './routes/BookingRoute.js';
import AdminRouter from './routes/AdminRoutes.js';
import userRouter from './routes/UserRoutes.js';
import { stripeWebhooks } from './controllers/stripewebhook.js';
const app=express();
const port=3000;
await connectDB();
//strie webhook route
app.use('/api/stripe',express.raw({type:'application/json'}),stripeWebhooks)
//middleware
app.use(express.json())
app.use(cors());
app.use(clerkMiddleware())
//Api routes
app.get('/',(req,res)=>res.send('server is runnihg '))
app.use('/api/inngest',serve({client:inngest,functions}))
app.use('/api/show',showRouter)
app.use('/api/booking',bookingrouter)
app.use('/api/admin',AdminRouter)
app.use('/api/user',userRouter)
app.listen(port,()=>console.log(`server is listening on port http://localhost:${port}`));
