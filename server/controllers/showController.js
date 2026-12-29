import axios from "axios"
import Movie from '../models/Movie.js'
import Show from '../models/Show.js'
//api to get now playing movies from TMDB api
const authHeader = {
      headers: { Authorization: `Bearer ${process.env.TMDB_API_KEY}` },
    };

export const getNowPlayingMovies = async (req, res) => {
  try {

    const baseUrl = "https://" + "api.themoviedb.org/3";
    const today = new Date().toISOString().split("T")[0];
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
      .toISOString()
      .split("T")[0];

    const [globalRes, indianRes] = await Promise.all([
      axios.get(`${baseUrl}/movie/now_playing?region=IN&page=1`, authHeader),
      axios.get(
        `${baseUrl}/discover/movie?region=IN&with_original_language=hi|ta|te|ml&with_release_type=3|2&primary_release_date.gte=${thirtyDaysAgo}&primary_release_date.lte=${today}&sort_by=popularity.desc`,
        authHeader
      ),
    ]);

    const combined = [
      ...(indianRes.data.results || []),
      ...(globalRes.data.results || []),
    ];

    const movies = Array.from(
      new Map(combined.map((movie) => [movie.id, movie])).values()
    );

    res.json({ success: true, movies });
  } catch (error) {
    console.error("TMDB Error:", error.response?.data || error.message);
    res.json({ success: false, message: error.message });
  }
};

    //api to add a new show to database
    export const addShow=async(req,res)=>{
        try{
 const {movieId,showsInput,showPrice}=req.body;
 let movie= await Movie.findById(movieId);
 if (!movie)
 {
    const [movieDetailResponse,movieCreditResponse,movieVideoResponse]=await Promise.all([
        axios.get(`https://api.themoviedb.org/3/movie/${movieId}`,{
            headers:{Authorization: `Bearer ${process.env.TMDB_API_KEY}`}
        }),
        axios.get(`https://api.themoviedb.org/3/movie/${movieId}/credits`,
       {
            headers:{Authorization: `Bearer ${process.env.TMDB_API_KEY}`}
 }),
  axios.get(`https://api.themoviedb.org/3/movie/${movieId}/videos?include_video_language=hi,ta,te,ml,en,null`,{
            headers:{Authorization: `Bearer ${process.env.TMDB_API_KEY}`}
        })
 ])
 const movieApiData=movieDetailResponse.data;
 const creditresponse=movieCreditResponse.data;
 const movieVideosData = movieVideoResponse.data;

// Pick the first official YouTube Trailer (or fallback to Teaser)
const trailer =
  movieVideosData.results?.find(
    (vid) => vid.site === 'YouTube' && vid.type === 'Trailer'
  ) ||
  movieVideosData.results?.find(
    (vid) => vid.site === 'YouTube' && vid.type === 'Teaser'
  );
 const movieDetails={
     _id: movieId,
  title: movieApiData.title,
  overview: movieApiData.overview,
  poster_path: movieApiData.poster_path,
  backdrop_path: movieApiData.backdrop_path,
  genres: movieApiData.genres,
  casts: creditresponse.cast,
  release_date: movieApiData.release_date,
  original_language: movieApiData.original_language,
  tagline: movieApiData.tagline || " ",
  vote_average: movieApiData.vote_average,
  runtime: movieApiData.runtime,
  trailerKey: trailer?.key || '',
}
  movie=await Movie.create(movieDetails)
        }else if (!movie.trailerKey) {
      const { data: videoData } = await axios.get(
        `https://api.themoviedb.org/3/movie/${movieId}/videos?include_video_language=hi,ta,te,ml,en,null`,
        authHeader
      );
      const trailer =
        videoData.results?.find(
          (vid) => vid.site === "YouTube" && vid.type === "Trailer"
        ) ||
        videoData.results?.find(
          (vid) => vid.site === "YouTube" && vid.type === "Teaser"
        );
      if (trailer?.key) {
        movie.trailerKey = trailer.key;
        await movie.save();
      }
    }
        //CREATE A NEW SHOW AND PUSH IN DATABASE
    const showtocreate=[];
    showsInput.forEach(show=>{
       const showdate=show.date;
       show.time.forEach((time)=>{
        const datetimeString=`${showdate}T${time}`;
        showtocreate.push({
            movie:movieId,
            showDateTime:new Date(datetimeString),
            showPrice,occupiedSeats:{}
        })
       })
    })
    if(showtocreate.length>0){
        await Show.insertMany(showtocreate)
    }
    res.json({success:true,message:"show added successfully"})
}
 catch(error){
 console.error(error);
 res.json({success:false,message:error.message})
    }}
    //api to get all thes shows from database
    export const getShows=async(req,res)=>{
        try{
        const shows=await Show.find({showDateTime:{$gte : new Date()}}).populate('movie').sort({showDateTime:1})
        //filter unique shows
        const uniqueShows=new Set(shows.map(show=>show.movie))
        res.json({success:true,shows:Array.from(uniqueShows)})}
         catch(error){
  res.json({success:false,message:error.message})
    };};
    export const getShow = async (req, res) => {
  try {
    const { movieId } = req.params;
    const shows = await Show.find({
      movie: movieId,
      showDateTime: { $gte: new Date() },
    });
    const movie = await Movie.findById(movieId);

    const dateTime = {};

    shows.forEach((show) => {
      const date = show.showDateTime.toISOString().split("T")[0];
      if (!dateTime[date]) {
        dateTime[date] = [];
      }
      dateTime[date].push({ time: show.showDateTime, showId: show._id });
    });

    res.json({ success: true, movie, dateTime });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
