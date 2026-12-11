import React from 'react'
import HeroSection from '../components/HeroSection'
import FeaturedSection from '../components/FeaturedSection'
import TrailerSection from '../components/TrailerSection'
import { useEffect} from 'react'
import { useLocation } from 'react-router-dom'
const Home = () => {
  const { hash } = useLocation()
  useEffect(() => {
    if (hash === '#trailer') {
      document.getElementById('trailer')?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [hash])
  return (
    <div>
      <HeroSection />
      <FeaturedSection />
      <div id="trailer"><TrailerSection /></div>
    </div>
  )
}

export default Home
