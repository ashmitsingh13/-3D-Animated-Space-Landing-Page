import React, { useState } from 'react'
import { IoRocketSharp } from "react-icons/io5";
import { RxHamburgerMenu } from "react-icons/rx";
import ResponsiveMenu from './ResponsiveMenu';

const Navbar = () => {
    const [showMenu, setShowMenu] = useState(false);

    const toggleMenu = () => {
        setShowMenu(!showMenu);
    }
  return (
    <>
    <nav className='bg-[#351858] text-white p-6 relative z-50'>
        <div data-aos='fade' className='container px-16 flex justify-between items-center'>
            <h1 className='text-3xl font-semibold flex justify-center items-center gap-2'><IoRocketSharp />MOMINTO</h1>
            <ul className=' hidden md:flex items-center gap-4 lg:gap-8'>
                <li>
                    <a href="#home" className='text-xl inline-block py-2 px-3 hover:text-yellow-400 transition-colors duration-200'>Home</a>
                </li>
                <li>
                    <a href="#features" className='text-xl inline-block py-2 px-3 hover:text-yellow-400 transition-colors duration-200'>Features</a>
                </li>
                <li>
                    <a href="#pricing" className='text-xl inline-block py-2 px-3 hover:text-yellow-400 transition-colors duration-200'>Pricing</a>
                </li>
                <li>
                    <a href="#contactus" className='text-xl inline-block py-2 px-3 hover:text-yellow-400 transition-colors duration-200'>Contact Us</a>
                </li>
                <li >
                    <button className='py-2 px-6 rounded-full hover:bg-[#f21b74]  border border-white hover:border-transparent transition-all duration-200 shadow-[3px_3px_4px_rgba(0,0,0,0.25),_inset_2px_5px_6px_rgba(255,255,255,0.37),_inset_0px_-5px_6px_rgba(0,0,0,0.37)]'>Login</button>
                </li>
            </ul>
            <div className='md:hidden flex items-center'>
                <button onClick={toggleMenu} className='text-white' >
                <RxHamburgerMenu className=' text-3xl cursor-pointer' />
                </button>
            </div>
        </div>
    </nav>
    
    <ResponsiveMenu showMenu={showMenu} /> 
    </>
  )
}

export default Navbar