import React from 'react';
import { NavLink } from 'react-router';
import logo from '../../../assets/logo.png'

const Header = () => {


    const navItem=<>
     <li><NavLink to={'/'}>Home</NavLink></li>
             <li ><NavLink to={'appointmentlist'}>My-Booking</NavLink></li>
             <li><NavLink to={'bookedlist'}>Blogs</NavLink></li>
             <li><NavLink>Contact Us</NavLink></li>
    
    
    </>

    
       
    


    return (
        <div className="navbar border-b-2 border-b-white bg-gray-200  shadow-sm md:px-20">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow text-gray-600 font-semibold">
        {
            navItem
        }
      </ul>
    </div>
    <a className="btn btn-ghost text-xl"><img className='w-[30px]' src={logo}></img> Doctors</a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1 text-gray-600 font-semibold">
     {
        navItem
     }
    </ul>
  </div>
  <div className="navbar-end">
    <a className="btn bg-blue-600 rounded-lg text-white">Emergency</a>
  </div>
</div>
    );
};

export default Header;