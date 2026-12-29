import express from 'express'
import { protectAdmin } from '../middleware/auth.js';
import { isAdmin,allbookings, allShows, DashboardData } from '../controllers/adminController.js';
const AdminRouter=express.Router();
AdminRouter.get('/is-admin',protectAdmin,isAdmin)
AdminRouter.get('/dashboard',protectAdmin,DashboardData)
AdminRouter.get('/all-shows',protectAdmin,allShows)
AdminRouter.get('/all-bookings',protectAdmin,allbookings)
export default AdminRouter