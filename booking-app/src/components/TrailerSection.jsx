/*import React from 'react'

import { useEffect } from 'react';
import { useState } from 'react';
import BlurCircle from './BlurCircle';
import ReactPlayer from 'react-player';
import { PlayCircleIcon } from 'lucide-react';
import { useAppContext } from '../contexts/Appcontext';


const TrailerSection = () => {
  const [currentTrailer, setCurrentTrailer] = useState(null);
  const{shows,image_base_url}=useAppContext
  const trailers = (shows || [])
  .filter((movie) => movie.trailerKey)
  .slice(0, 5)
  .map((movie) => ({
    id: movie._id,
    image: `${image_base_url}${movie.backdrop_path || movie.poster_path}`,
    videoUrl: `https://youtube.com{movie.trailerKey}`,
  }));
  useEffect(() => {
  if (trailers.length > 0 && !currentTrailer) {
    setCurrentTrailer(trailers[0]);
  }
}, [shows]);

if (!currentTrailer) return null;
  return (
    <div id="trailer" className='px-6 md:px-16 lg:px-24 xl:px-44 py-20 overflow-hidden'>
        <p className='text-gray-300 font-medium text-lg  max-w-[960px] mx-auto'>Trailers</p>
        <div className='relative mt-6'>
            <BlurCircle top='-100px' right='-100px' />
            <ReactPlayer src={currentTrailer.videoUrl} controls={false} className='mx-auto max-w-full' width='960px' height='540px'/>
        </div>
        <div className='group grid grid-cols-5 gap-4 md:gap-8 mt-8 max-w-3xl mx-auto'>
    {trailers.map((trailer) => (
        <div
            key={trailer.id}
            className='relative group-hover:not-hover:opacity-50 hover:-translate-y-1 duration-300 transition max-md:h-60 md:max-h-60 cursor-pointer'
            onClick={() => setCurrentTrailer(trailer)}
        >
            <img
                src={trailer.image}
                alt="trailer"
                className='rounded-lg w-full h-full object-cover brightness-75'
            />
            <PlayCircleIcon
                strokeWidth={1.6}
                className="absolute top-1/2 left-1/2 w-5 md:w-8 h-5 md:h-12 transform -translate-x-1/2 -translate-y-1/2"
            />
        </div>
    ))}
</div>
    </div>
  )
}

export default TrailerSection*/
import React, { useEffect, useState } from 'react';
import BlurCircle from './BlurCircle';
import ReactPlayer from 'react-player';
import { PlayCircleIcon } from 'lucide-react';
import { useAppContext } from '../contexts/Appcontext';

const TrailerSection = () => {
  const [currentTrailer, setCurrentTrailer] = useState(null);
  const { shows, image_base_url,selectedTrailerId } = useAppContext();

  const trailers = (shows || [])
    .filter((movie) => movie.trailerKey)
    .slice(0, 5)
    .map((movie) => ({
      id: movie._id,
      image: `${image_base_url}${movie.backdrop_path || movie.poster_path}`,
      videoUrl: `https://youtube.com/watch?v=${movie.trailerKey}`,
    }));

  useEffect(() => {
     if (trailers.length === 0) return;
    if (trailers.length > 0 && !currentTrailer) {
      setCurrentTrailer(trailers[0]);
    }
    if (selectedTrailerId) {
      const matched = trailers.find(
        (t) => String(t.id) === String(selectedTrailerId)
      );
      if (matched) {
        setCurrentTrailer(matched);
        return;
      }
    }
  }, [shows,selectedTrailerId]);
  if (!currentTrailer) return null;
  

  return (
    <div id="trailer" className="px-6 md:px-16 lg:px-24 xl:px-44 py-20 overflow-hidden">
      <p className="text-gray-300 font-medium text-lg max-w-[960px] mx-auto">Trailers</p>
      <div className="relative mt-6">
        <BlurCircle top="-100px" right="-100px" />
        <ReactPlayer
          src={currentTrailer.videoUrl}
          controls={true}
          className="mx-auto max-w-full"
          width="960px"
          height="540px"
        />
      </div>
      <div className="group grid grid-cols-5 gap-4 md:gap-8 mt-8 max-w-3xl mx-auto">
        {trailers.map((trailer) => (
          <div
            key={trailer.id}
            className="relative group-hover:not-hover:opacity-50 hover:-translate-y-1 duration-300 transition max-md:h-60 md:max-h-60 cursor-pointer"
            onClick={() => setCurrentTrailer(trailer)}
          >
            <img
              src={trailer.image}
              alt="trailer"
              className="rounded-lg w-full h-full object-cover brightness-75"
            />
            <PlayCircleIcon
              strokeWidth={1.6}
              className="absolute top-1/2 left-1/2 w-5 md:w-8 h-5 md:h-12 transform -translate-x-1/2 -translate-y-1/2"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrailerSection;
