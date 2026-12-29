import { createContext, useContext, useEffect, useState } from "react";
import axios from 'axios'
import { useAuth,useUser } from "@clerk/react";
import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router-dom";
axios.defaults.baseURL=import.meta.env.VITE_BASE_URL
export const Appcontext=createContext();
export const AppProvider=({children})=>{
    const [isAdmin,setisAdmin]=useState(false)
    const [selectedTrailerId, setSelectedTrailerId] = useState(null);
    const [shows,setshows]=useState([])
    const [favoritemovies,setfavoritemovies]=useState([])
    const[addingshow,setaddingshow]=useState(false);
    const image_base_url=import.meta.env.VITE_TMDB_IMAGE_BASE_URL;
    const{user}=useUser();
    const {getToken}=useAuth();
    const location=useLocation();
    const navigate=useNavigate();

    const fetchisadmin=async()=>{
   try{
    const {data}=await axios.get('/api/admin/is-admin',{headers:{Authorization:`Bearer ${await getToken()}`}})
    setisAdmin(data.isAdmin)
    if(!data.isAdmin && location.pathname.startsWith('/admin')){
        navigate('/')
        toast.error('you are not authorized to access admin dashboard')
    }
   }
   catch(error){
    console.error(error)
   }
    }
    const fetchshows=async()=>{
        try{const {data}=await axios.get('/api/show/all')
        if(data.success){
            setshows(data.shows)
        }
        else{
            toast.error(data.message)
        }}
        catch(error){
            console.error(error)
        }
    }
    const fetchFavoritemovies=async()=>{
        try{
            const {data}=await axios.get('/api/user/get-favorites',{headers:{Authorization:`Bearer ${await getToken()}`}})
            if(data.success){
                setfavoritemovies(data.movies)
            }
            else{
                toast.error(data.message)
            }
        }
        catch(error){
            console.error(error)
        }
    }
    useEffect(()=>{
            fetchshows();
    },[])
    useEffect(()=>{
        if(user){
            fetchisadmin();
         fetchFavoritemovies();}
    },[user])
    const value = {
  axios,
  isAdmin,
  fetchisadmin,
  fetchshows,
  fetchFavoritemovies,
  user,
  getToken,
  navigate,
  shows,
  favoritemovies,
  image_base_url,
  selectedTrailerId,
  setSelectedTrailerId,
};
    return(
        <Appcontext.Provider value={value}>
            {children}
        </Appcontext.Provider>
    )
}
export const useAppContext=()=>useContext(Appcontext)