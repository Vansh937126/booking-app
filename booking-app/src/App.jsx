import { useState } from 'react'
import './App.css'
import{Routes,Route,useLocation} from "react-router-dom";
import Navbar from './components/Navbar.jsx';
import Footer from './components/footer.jsx';
import Home from './pages/Home';
import Movies from './pages/Movies';
import MovieDetails from './pages/MovieDetails';    
import MyBookings from './pages/MyBookings';
import Favourites from './pages/favourites.jsx';
import {Toaster} from 'react-hot-toast';  
import SeatLayout from './pages/SeatLayout.jsx';
import Layout from './pages/admin/Layout.jsx';
import Dashboard from './pages/admin/Dashboard.jsx';
import AddShows from './pages/admin/AddShows.jsx';
import ListShows from './pages/admin/ListShows.jsx';
import ListBookings from './pages/admin/ListBookings.jsx';


function App() {
  const isadminroute = useLocation().pathname.startsWith("/admin")  ;
  return (
    <>
    <Toaster />
    {!isadminroute && <Navbar />}
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/movies" element={<Movies />} />
      <Route path="/movies/:id" element={<MovieDetails />} />
      <Route path="/my-bookings" element={<MyBookings />} />
      <Route path="/favourites" element={<Favourites />} />
      <Route path="/movies/:id/:date" element={<SeatLayout />} />
      <Route path='/admin/*'element={<Layout/>}>
      <Route index element={<Dashboard />}/>
       <Route path='add-shows' element={< AddShows/>}/>
       <Route path='list-bookings' element={< ListBookings/>}/>
       <Route path='list-shows' element={< ListShows/>}/>
      </Route>
    </Routes>
    {!isadminroute && <Footer />}
    </>
  )
}

export default App
