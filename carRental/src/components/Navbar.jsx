import React, { useState } from 'react'
import { assets, menuLinks } from '../assets/assets'
import { Link, useLocation, useNavigate } from 'react-router-dom'

const Navbar = ({setShowLogin}) => {

    const location = useLocation()
    const [open, setOpen] = useState(false)
    const navigate = useNavigate()

  return (
    <div className=''>
        <Link to="/" >
            <img src={assets.logo } alt="logo" className='h-8'/>
        </Link>

        <div className={`max-sm:fixed max-sm:h-screen max-sm:w-full max-sm:top-16 max-sm:border-t border-bordercolor right-0 flex flex-col sm:flex-row items-start smitems-center gap-4 sm:gap-8 max-sm:p-4 transition-all duration-300 z-50 ${location.pathname === "/" ? "bg-light" : "bg-white"} ${open ? "max-sm:translate-x-0" : "max-sm:translate-x-full"}`}>
            {/* mapping throught the menuLinks array to create links */}
            {menuLinks.map((link, index) => (
                <Link to={link.path} key={index}> 
                  {link.name}  
                </Link>
            ))};

            <div>
                <input type="text" placeholder='search cars'/>
                <img src={assets.search_icon} alt="search icon" />
            </div>

            <div>
                <button onClick={()=> navigate('/owner')} className='cursor-pointer'>Dashboard</button>
                <button onClick={()=> setShowLogin(true)} className='cursor-pointer'>Login</button>
            </div>

        </div>

            <button onClick={() => setOpen(!open)} className='sm:hidden cursor-pointer' aria-label='menu'> 
                <img src={open ? assets.close_icon : assets.menu_icon} alt="menu" />
            </button>

    </div>
  )
}

export default Navbar