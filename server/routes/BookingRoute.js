import express from 'express'
import { createBooking, getoccupiedseats } from '../controllers/BookingController.js'
const bookingrouter=express.Router();
bookingrouter.post('/create',createBooking);
bookingrouter.get('/seat/:showId',getoccupiedseats)
export default bookingrouter;