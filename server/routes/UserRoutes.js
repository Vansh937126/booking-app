import express from 'express'
import { getfavorites, getUserBooking, updatefavorites } from '../controllers/UserController.js';
const userRouter=express.Router();
userRouter.get('/bookings',getUserBooking)
userRouter.post('/update-favorite',updatefavorites)
userRouter.get('/get-favorites',getfavorites)
export default userRouter;