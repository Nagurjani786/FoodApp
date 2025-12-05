import React, { useState } from 'react'
import Navbar from './components/Navbar/Navbar'
import Home from './pages/Home/Home'
import Cart from './pages/Cart/Cart'
import PlaceOrder from './pages/PlaceOrder/PlaceOrder'
import Profile from './pages/Profile/Profile'
import Footer from './components/Footer/Footer'
import LoginPopUp from './components/LoginPopUp/LoginPopUp'
import { Route, Routes } from 'react-router-dom'

const USER_PROFILE_KEY = 'userProfile'
const isBrowser = () => typeof window !== 'undefined'
const getStoredAuth = () => isBrowser() && localStorage.getItem('isAuthenticated') === 'true'
const getStoredProfile = () => { if (!isBrowser()) return null; try { const profile = localStorage.getItem(USER_PROFILE_KEY); return profile ? JSON.parse(profile) : null } catch (error) { console.warn('Unable to parse stored profile:', error); return null } }

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(getStoredAuth), [showLogin, setShowLogin] = useState(() => !getStoredAuth()), [userProfile, setUserProfile] = useState(getStoredProfile)

  const handleLoginSuccess = (profile) => { setIsAuthenticated(true); localStorage.setItem('isAuthenticated', 'true'); const nextProfile = profile || userProfile; setUserProfile(nextProfile); if (nextProfile) localStorage.setItem(USER_PROFILE_KEY, JSON.stringify(nextProfile)); setShowLogin(false) }

  const handleLogout = () => { setIsAuthenticated(false); localStorage.removeItem('isAuthenticated'); localStorage.removeItem(USER_PROFILE_KEY); setUserProfile(null); setShowLogin(true) }

  const shouldShowLogin = !isAuthenticated || showLogin

  if (shouldShowLogin) {
    return (
      <>
        <LoginPopUp
          setShowLogin={setShowLogin}
          onLoginSuccess={handleLoginSuccess}
          isBlocking={!isAuthenticated}
        />
      </>
    )
  }

  return (
    <>
      <div className='app'>
        <Navbar
          setShowLogin={setShowLogin}
          isAuthenticated={isAuthenticated}
          onLogout={handleLogout}
          userProfile={userProfile}
        />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/place-order" element={<PlaceOrder />} />
          <Route path="/profile" element={<Profile userProfile={userProfile} />} />
        </Routes>
      </div>
      <Footer />
    </>
  )
}

export default App