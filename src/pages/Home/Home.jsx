import React, { useEffect, useState } from 'react'
import Header from '../../components/Header/Header'
import FoodDisplay from '../../components/FoodDisplay/FoodDisplay'
import ExploreMenu from '../../components/ExploreMenu/ExploreMenu'
import AppDownload from '../../components/AppDownload/AppDownload'
import { useLocation } from 'react-router-dom'

const Home = () => {
    const location = useLocation()
    const [category,setCategory] = useState("All")

    useEffect(() => {
        const requestedCategory = location?.state?.initialCategory
        const scrollToSection = location?.state?.scrollToSection
        
        if (requestedCategory) {
            setCategory(requestedCategory)
            setTimeout(() => {
                const menuSection = document.getElementById('explore-menu')
                menuSection?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }, 100)
        }
        
        if (scrollToSection) {
            setTimeout(() => {
                if (scrollToSection === 'home') {
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                } else {
                    const section = document.getElementById(scrollToSection)
                    section?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }
            }, 100)
        }
    }, [location?.state?.initialCategory, location?.state?.scrollToSection])

  return (
    <div>
        <Header/>
        <ExploreMenu category={category} setCategory={setCategory}/>

        <FoodDisplay category={category}/>
        <AppDownload/>
    </div>
  )
}

export default Home