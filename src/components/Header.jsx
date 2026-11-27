import React, { useContext } from 'react'
import { NavLink } from 'react-router-dom'
import { MainDataContext } from '../Contexts/MainContext'
import logo from "/assets/logo.png"

const Header = () => {
    return (
        <header className='w-full h-[10vh] bg-[#E3E6F3]  flex justify-between px-20 items-center fixed top-0 z-50' >
            <img src={logo} alt="logo image" />

            <nav className=' flex justify-center gap-10 text-xl font-bold items-center ' >
                <NavLink to={'/'}>Home</NavLink>
                <NavLink to={"auth/shop"} >Shop</NavLink>
                <NavLink to={'/blogs'}>Blogs</NavLink>
                <NavLink to={'/about'}>About</NavLink>

                <NavLink to={"/contact-us"} >Contact</NavLink>
                <NavLink to={"/auth/cart"} >Cart</NavLink>


            </nav>
        </header>
    )
}

export default Header



