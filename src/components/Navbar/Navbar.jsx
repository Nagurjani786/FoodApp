import React,{useContext, useEffect, useRef, useState} from 'react'
import { assets, menu_list } from '../../assets/frontend_assets/assets'
import { Link, useNavigate } from 'react-router-dom'
import { StoreContext } from '../../context/StoreContext'

const navbarStyles = `
.navbar{
    padding: 20px 0px;
    width: 100%;
    max-width: 1200px;
    margin: 0 auto;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 24px;
    background: linear-gradient(135deg, #ffffff 0%, #fff8f8 50%, #fff0f0 100%);
    backdrop-filter: blur(10px);
    border-bottom: 1px solid rgba(255, 99, 71, 0.1);
    position: sticky;
    top: 0;
    z-index: 1000;
}
.navbar-brand{
    font-size: 28px;
    font-weight: 700;
    text-decoration: none;
    color: #1f1f1f;
    letter-spacing: 0.5px;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    background: linear-gradient(45deg, #ff4d4f, #ff8a3c, #ff4d4f);
    background-size: 200% 200%;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: gradientShift 3s ease infinite;
}
@keyframes gradientShift {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
}
.navbar-brand span{
    color: #ff4d4f;
    -webkit-text-fill-color: #ff4d4f;
}
.navbar-menu{
    display: flex;
    list-style: none;
    gap: 24px;
    color: #49557e;
    font-size:18px ;
    flex: 1;
    align-items: center;
}
.navbar-search-li {
    flex: 1;
    min-width: 280px;
}

.navbar-search-wrap {
    display: flex;
    align-items: center;
    gap: 10px;
    border: 1px solid rgba(73, 85, 126, 0.35);
    border-radius: 999px;
    padding: 6px 12px 6px 16px;
    background: #fff;
    box-shadow: 0 10px 25px rgba(73, 85, 126, 0.12);
}

.navbar-search-icon-img {
    width: 20px;
    height: 20px;
    opacity: 0.55;
}

.navbar-search-input {
    flex: 1;
    border: none;
    font-size: 15px;
    color: #1f1f1f;
    outline: none;
}

.navbar-search-input::placeholder {
    color: #9fa5c0;
}

.navbar-search-submit {
    border: 2px solid #2e3562;
    background: transparent;
    color: #2e3562;
    font-size: 15px;
    padding: 6px 18px;
    border-radius: 999px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s ease;
}

.navbar-search-submit:hover {
    background: #2e3562;
    color: #fff;
}

.navbar-right{
    display: flex;
    align-items: center;
    gap: 24px;
}
.navbar-profile{
    position: relative;
}
.profile-trigger{
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: transparent;
    border: 1px solid rgba(255,99,71,0.4);
    border-radius: 24px;
    padding: 6px 14px;
    cursor: pointer;
    transition: border-color 0.2s ease, color 0.2s ease;
    color: #1f1f1f;
}
.profile-avatar{
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: linear-gradient(135deg, #ff4d4f, #ff8a3c);
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 600;
    font-size: 16px;
    box-shadow: 0 6px 16px rgba(255,99,71,0.4);
}
.profile-name{
    font-size: 15px;
    font-weight: 600;
    color: #1f1f1f;
}
.profile-caret{
    font-size: 12px;
    color: tomato;
    transition: transform 0.2s ease;
}
.profile-caret.open{
    transform: rotate(180deg);
}
.profile-trigger:hover{
    border-color: #ff4d4f;
    background: linear-gradient(135deg, rgba(255,99,71,0.05), rgba(255,138,60,0.05));
}
.navbar button{
    background: linear-gradient(135deg, #ff4d4f, #ff8a3c);
    border: none;
    color: #fff;
    font-size: 16px;
    padding: 10px 30px;
    border-radius: 50px;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 4px 15px rgba(255,99,71,0.3);
}
.navbar button:hover{
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(255,99,71,0.4);
}
.profile-dropdown{
    position: absolute;
    top: 110%;
    right: 0;
    min-width: 180px;
    background: #ffffff;
    border-radius: 16px;
    box-shadow: 0 18px 45px rgba(15, 23, 42, 0.15);
    padding: 8px 0;
    display: flex;
    flex-direction: column;
    z-index: 1200;
}
.dropdown-item{
    width: 100%;
    padding: 10px 16px;
    text-align: left;
    background: transparent;
    border: none;
    font-size: 14px;
    color: tomato;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 8px;
}
.dropdown-item:hover{
    background: transparent;
    color: tomato;
}
.dropdown-item.logout{
    color: #b91c1c;
}
.navbar .active{
    padding-bottom: 2px;
    border-bottom: 2px solid tomato;
}
.navbar li{
    cursor: pointer;
    color: #49557e;
}
.navbar-search-icon{
    position: relative;
}
.navbar-search-icon .dot{
    position: absolute;
    top: -8px;
    right:-8px;
    min-width: 10px;
    min-height: 10px;
    background-color:tomato;
    border-radius: 5px;
}
.cart-toggle{
    background: none;
    border: none;
    padding: 0;
    cursor: pointer;
    position: relative;
}
.cart-toggle:hover img{
    transform: scale(1.1);
}
.cart-toggle img{
    transition: transform 0.2s ease;
}
@media (max-width: 1050px) {
    .navbar .logo{
        width: 140px;
    }
    .navbar-menu{
        gap:20px;
        font-size: 17px;
    }
    .navbar-right{
        gap:30px;
    }
    .navbar-right img{
        width:22px;
    }
    .navbar-right button{
        padding: 8px 25px;
    }
}
@media (max-width: 900px) {
    .navbar .logo{
        width: 120px;
    }
    .navbar-menu{
        gap:15px;
        font-size: 16px;
    }
    .navbar-right{
        gap:20px;
    }
    .navbar-right img{
        width:20px;
    }
    .navbar-right button{
        padding: 7px 20px;
        font-size: 15px;;
    }
}
@media (max-width: 750px) {
    .navbar-menu{
       display: none;
    }
    .navbar{
        justify-content: space-between;
        padding: 16px 0;
    }
}
@media (max-width: 560px) {
    .navbar{
        flex-direction: column;
        align-items: flex-start;
    }
    .navbar-right{
        width: 100%;
        justify-content: space-between;
    }
    .navbar-right button{
        flex: 1;
        text-align: center;
    }
}
`

const ensureNavbarStyles = () => {
  if (typeof document === 'undefined') return
  if (document.getElementById('navbar-inline-styles')) return
  const style = document.createElement('style')
  style.id = 'navbar-inline-styles'
  style.innerHTML = navbarStyles
  document.head.appendChild(style)
}

const Navbar = ({ setShowLogin, isAuthenticated = false, onLogout = () => {}, userProfile = null }) => {

    const [menu,setMenu]=useState("home")
    const [searchQuery, setSearchQuery] = useState('')
    const { getTotalAmount } = useContext(StoreContext)
    const hasItems = getTotalAmount() > 0;

    const [isProfileOpen, setIsProfileOpen] = useState(false)
    const profileRef = useRef(null)
    const navigate = useNavigate()

    const profileName = userProfile?.name || 'Guest User'
    const profileEmail = userProfile?.email || 'guest@example.com'
    const profileInitial = profileName?.[0]?.toUpperCase() || 'G'

    useEffect(() => {
        ensureNavbarStyles()
    }, [])

    useEffect(() => {
        if (!isAuthenticated) {
            setIsProfileOpen(false)
            return
        }

        const handleClickOutside = (event) => {
            if (profileRef.current && !profileRef.current.contains(event.target)) {
                setIsProfileOpen(false)
            }
        }

        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [isAuthenticated])

    const handleProfileToggle = () => {
        setIsProfileOpen((prev) => !prev)
    }

    const handleNavigateToProfileSection = (section) => {
        navigate('/profile', { state: { initialSection: section } })
        setIsProfileOpen(false)
    }

    const handleLogout = () => {
        onLogout()
        setIsProfileOpen(false)
    }

    const scrollToSection = (menuKey, sectionId) => {
        setMenu(menuKey)

        // If we're not on the home page, navigate there first
        if (window.location.pathname !== '/') {
            navigate('/', { state: { scrollToSection: sectionId } })
            return
        }

        // If we're on home page, just scroll
        if (sectionId === 'home') {
            window.scrollTo({ top: 0, behavior: 'smooth' })
            return
        }

        const section = document.getElementById(sectionId)
        if (section) {
            section.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
    }

    const handleSearchSubmit = () => {
        const normalizedQuery = searchQuery.trim().toLowerCase()
        if (!normalizedQuery) return
        const matchedCategory = menu_list.find(({ menu_name }) =>
            menu_name.toLowerCase().includes(normalizedQuery)
        )
        if (matchedCategory) {
            navigate('/', { state: { initialCategory: matchedCategory.menu_name } })
            setSearchQuery('')
        }
    }

  return (
    <div className='navbar'>
        <Link to='/' className='navbar-brand'>Foodie <span>Express</span></Link>
        <ul className='navbar-menu'>
            <li onClick={()=>scrollToSection('home','home')} className={menu==="home"?"active":""}>Home</li>
            <li onClick={()=>scrollToSection('Menu','explore-menu')} className={menu==="Menu" ?"active":""}>Menu</li>
            <li className='navbar-search-li'>
                <div className='navbar-search-wrap'>
                    <img src={assets.search_icon} alt='' className='navbar-search-icon-img' />
                    <input
                        type='text'
                        className='navbar-search-input'
                        placeholder='Search for dishes or restaurants'
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                                e.preventDefault()
                                handleSearchSubmit()
                            }
                        }}
                    />
                    <button
                        type='button'
                        className='navbar-search-submit'
                        onClick={handleSearchSubmit}
                    >
                        Search
                    </button>
                </div>
            </li>
        </ul>

        <div className='navbar-right'>
            <div className='navbar-search-icon'>
                <Link to='/cart'><img src={assets.basket_icon} alt=""/></Link>
                <div className={hasItems ? 'dot' : ''}></div>
            </div>

            {isAuthenticated ? (
                <div className='navbar-profile' ref={profileRef}>
                    <button className='profile-trigger' onClick={handleProfileToggle} aria-label='Open profile menu'>
                        <div className='profile-avatar'>{profileInitial}</div>
                        <span className='profile-name'>{profileName}</span>
                        <span className={`profile-caret ${isProfileOpen ? 'open' : ''}`}>▾</span>
                    </button>
                    {isProfileOpen && (
                        <div className='profile-dropdown'>
                            <button
                                type='button'
                                className='dropdown-item'
                                onClick={() => {
                                    setIsProfileOpen(false)
                                    navigate('/profile')
                                }}
                            >
                                Profile
                            </button>
                            <button
                                type='button'
                                className='dropdown-item'
                                onClick={() => handleNavigateToProfileSection('reviews')}
                            >
                                Reviews
                            </button>
                            <button
                                type='button'
                                className='dropdown-item'
                                onClick={() => handleNavigateToProfileSection('settings')}
                            >
                                Settings
                            </button>
                            <button className='dropdown-item logout' type='button' onClick={handleLogout}>
                                Log out
                            </button>
                        </div>
                    )}
                </div>
            ) : (
                <button onClick={() => setShowLogin(true)}>
                    Sign-in
                </button>
            )}
        </div>
    </div>
  )
}

export default Navbar