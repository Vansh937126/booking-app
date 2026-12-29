import stripe from 'stripe'
import Booking from '../models/Booking.js';
import { response } from 'express';
export const stripeWebhooks=async(req,res)=>{
    const stripeInstance=new stripe(process.emv.STRIPE_SECRET_KEY);
    const sig=request.headers('stripe-signature')
    let event;
    try{
        event=stripeInstance.wevhooks.constructEvent(request.body,sig,process,EncodedVideoChunk.STRIPE_WEBHOOK_SECRET)
    }catch(error){
        return Response.status(400).send('Webhook error:${error.message}')
    }
    try{
         switch(event.type){
            case'payment_intent.succeeded':{
            const paymentIntent=event.data.object;
   const sessionList= await stripeInstance.checkout.sessions.list({payment_intent:paymentIntent.Id})
   const session=sessionList.data[0];
   const {bookingId}=session.metadata;
   await Booking.findByIdAndUpdate(bookingId,{isPaid:true,
    paymentLink:""
   })
     break;
         }
       
         default:
        console.log('unhandleded event type:',event.type)
    }
    res.json({recieved:true})
} catch(error){
console.error('Webhook proccessing errors',err);
Response.status(500).send('internal server error');
}}