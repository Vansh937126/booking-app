import Show from "../models/Show.js";
import Booking from "../models/Booking.js";
import stripe from 'stripe'
import { inngest } from "../inngest/index.js";

//function to check seat availibility
const checkSeatAvailibility=async(showId,selectedSeats)=>{
   try{ const showdata= await Show.findById(showId);
    if(!showdata) return false;
    //ceck the seat availiblity
    const occupiedSeats=showdata.occupiedSeats;
    const istaken=selectedSeats.some((seat)=>occupiedSeats[seat]);
    return !istaken;
   }


   catch(error){
    console.log(error.message);
    return false
   }
}
export const createBooking=async(req,res)=>{
    try{const userId = req.auth()?.userId || req.body.userId;

    const {showId,selectedSeats}=req.body;
    const {origin}=req.headers;
    //check seat availibltiy
    const isAvailable=await checkSeatAvailibility(showId,selectedSeats);
    if(!isAvailable)
       return  res.json({success:false,message:"selected seats are not available"})
    //get show detail
    const showdata=await Show.findById(showId).populate('movie');
    //create a new booking
    const booking=await Booking.create({
        user:userId,
        show:showId,
        amount:showdata.showPrice*selectedSeats.length,
        bookedSeats:selectedSeats
    })
    selectedSeats.map(seat=>{
        showdata.occupiedSeats[seat]=userId;
    })
    showdata.markModified('occupiedSeats');
    await showdata.save();
    //initiallize payment gateway
   const stripeInstance=new stripe(process.env.STRIPE_SECRET_KEY)
   //Creating line items for strie
   const line_items=[{
    price_data:{
        currency:'usd',
        product_data:{
            name:showdata.movie.title
        },unit_amount:Math.round(Number(booking.amount) * 100)
    },quantity:1
   }]
   const session=await stripeInstance.checkout.sessions.create({
    success_url:`${origin}/loading/my-bookings`,
    cancel_url:`${origin}/my-bookings`,
    line_items:line_items,
    mode:'payment',
    metadata:{
        bookingId:booking._id.toString()
    },
    expires_at:Math.floor(Date.now()/1000)+30*60,//expires in 30 minutes
   })
   booking.paymentLink=session.url
   await booking.save()
   //Run inngest scheduler functin to c heck the payment status after 10 minutes
   await inngest.send({
    name:'app/checkpayment',
    data:{
        bookingId:booking._id.toString()
    }
   })
    res.json({success:true,url:session.url})
}
    catch(error){
      console.log(error.message)
      res.json({success:false,message:error.message})
    }
}//fetch occupiedseatd data for a particular show
export const getoccupiedseats=async(req,res)=>{
    try{const {showId}=req.params;
const seats= await Show.findById(showId);
if (!seats) {
      return res.json({ success: false, message: "Show not found" });
    }
const occupiedSeats=Object.keys(seats.occupiedSeats);
res.json({success:true,showId,occupiedSeats})
}
    catch(error){
        res.json({success:false,message:error.message})
    }
}