import React from 'react';

import { NavLink } from 'react-router';
import logo from '../../../assets/logo.png'
import { FaFacebook } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
import { ImLinkedin } from "react-icons/im";
import { IoLogoYoutube } from "react-icons/io";

const Footer = () => {
    return (
        <div className='bg-[#3e3a3a] py-5  mt-25 '>
            <div className='flex justify-center'>
                <a className="btn text-white btn-ghost text-xl"><img className='w-[30px]' src={logo}></img> Doctors</a>
            </div>

            <ul className='flex justify-center gap-7 text-white
             border-b-2 border-gray-300 w-[400px] mx-auto pb-2'>
            <li><NavLink to={'/'}>Home</NavLink></li>
             <li><NavLink to={'/'}>My-Booking</NavLink></li>
             <li><NavLink to={'/'}>Blogs</NavLink></li>
             <li><NavLink to={'/'}>Contact Us</NavLink></li>
            </ul>

            <div className='flex justify-center items-center gap-5 mt-3  mb-10'>
                <NavLink  to={'https://www.facebook.com/?_rdc=4&_rdr'}><FaFacebook color='white' size={25} /></NavLink>
                <NavLink  to={'https://www.facebook.com/?_rdc=4&_rdr'}><FaInstagramSquare className='bg-gradient-to-tr from-[#f58529] via-[#dd2a7b] to-[#8134af]' size={25} /></NavLink>
                <NavLink  to={'https://www.facebook.com/?_rdc=4&_rdr'}><ImLinkedin color='white'  size={25}/></NavLink>
                <NavLink  to={'https://www.facebook.com/?_rdc=4&_rdr'}><IoLogoYoutube  color='red' size={25}/></NavLink>
               
            </div>


        </div>
    );
};

export default Footer;