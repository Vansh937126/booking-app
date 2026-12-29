import { clerkClient } from "@clerk/express";
import Booking from "../models/Booking.js";
import Movie from "../models/Movie.js";

//to get userbooking
export const getUserBooking=async(req,res)=>{
    try{const user=req.auth().userId;
    const userbooking=await Booking.find({user}).populate({
        path:'show',
        populate:{path:"movie"}
    }).sort({createdAt:-1})
    res.json({success:true,bookings:userbooking})}
    catch(error){
        console.log(error);
        res.json({success:false,message:ErrorEvent.message})
    }
}

//update favorite movies in privatemetadata
export const updatefavorites=async(req,res)=>{
    try{
  const {movieId}=req.body;
  const userId=req.auth().userId;
  const user = await clerkClient.users.getUser(userId)
  if(!user.privateMetadata)
    user.privateMetadata=[]
 if (!user.privateMetadata.favorites) {
      user.privateMetadata.favorites = [];
    }

    if(!user.privateMetadata.favorites.includes(movieId)){
    user.privateMetadata.favorites.push(movieId)
    }
    else{
        user.privateMetadata.favorites=user.privateMetadata.favorites.filter((item)=> item!= movieId )
    }
await clerkClient.users.updateUserMetadata(userId,{privateMetadata:user.privateMetadata})
res.json({success:true,message:"favorite movie updated"})}

   catch(error){
        console.log(error);
        res.json({success:false,message:error.message})
    }
}
//to get all the favorite movies
export const getfavorites=async(req,res)=>{
 try{
    const user= await clerkClient.users.getUser(req.auth().userId);
    const favorites=user.privateMetadata.favorites;
    //getting movie from database
    const movies=await Movie.find({_id:{$in:favorites}})
    res.json({success:true,movies})
 }
   catch(error){
 console.log(error);
        res.json({success:false,message:error.message})
    }
}