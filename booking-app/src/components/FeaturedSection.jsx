import React from 'react'
import {useNavigate} from 'react-router-dom'    
import { ArrowRight } from 'lucide-react'
import BlurCircle from './BlurCircle';
import { dummyShowsData } from '../assets/assets';
import MovieCard from './MovieCard';
import { useAppContext } from '../contexts/Appcontext';
const FeaturedSection = () => {
  const navigate = useNavigate();
const {shows}=useAppContext();
  return (
    <div className='px-6 md:px-16 lg:px-44 overflow-hidden'>
        <div className='relative flex  justify-between pt-20 pb-10 items-center'>
           <BlurCircle top='0' right='-80px' />
            <p className='text-gray-300 font-medium text-lg'>Now Showing</p>
            <button onClick={() => {navigate('/movies')}} className=' group flex items-center gap-2 text-sm text-gray-300'><span>Explore Movies</span> <ArrowRight className='group-hover:translate-x-0.5 transition w-4.5 h-4.5' /></button>
            </div>
<div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'>
      {shows.slice(0,4).map((show) => (
        <MovieCard key={show._id} movie={show} />
      ))}
</div>
<div className='flex justify-center mt-20'>
  <button onClick={() => {navigate('/movies'); scrollTo(0,0)}} className='px-10 py-3 text:sm bg-primary hover:bg-primary-dull transition rounded-md font-medium cursor-pointer flex items-center gap-1'>Show More <ArrowRight className='w-5 h-5' /></button>
</div>
    </div>
  )
}

export default FeaturedSection
