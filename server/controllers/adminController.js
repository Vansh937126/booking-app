import mongoose from 'mongoose'
import express from'express'
import Booking from '../models/Booking.js'
import User from '../models/User.js'
import Show from '../models/Show.js'
//Check if its admin
export const isAdmin=async(req,res)=>{
    res.json({success:true,isAdmin:true})
}
//get all bookings
export const allbookings=async(req,res)=>{
    try{
const bookings=await Booking.find({}).populate('user').populate({
    path:"show",populate:{path:'movie'}
}).sort({createdAt:-1})
res.json({success:true,bookings})}
catch(error){
    console.log(error);
    res.json({success:false,message:error.message})
}

}//get all shows
export const allShows=async(req,res)=>{
    try{
const shows=await Show.find({ showDateTime: { $gte: new Date() } }).populate('movie').sort({showDateTime:1})
res.json({success:true,shows})}
catch(error){
    console.log(error);
    res.json({success:false,message:error.message})
}
}
///to fetch the dashboard data
export const DashboardData=async(req,res)=>{
    try{
        const totalUser=await User.countDocuments();
        const activeShows=await Show.find({showDateTime :{$gte:new Date()}}).populate('movie');
        const bookings=await Booking.find({isPaid:true});
        const dashboardData={
            totalbooking:bookings.length,
            totalrevenue:bookings.reduce((acc,booking)=>
                acc+booking.amount,0),
            activeShows,totalUser,

        }
        res.json({success:true,dashboardData})
    }
    catch(error){
        console.log(error)
        res.json({success:false,message:error.message})
    }
}