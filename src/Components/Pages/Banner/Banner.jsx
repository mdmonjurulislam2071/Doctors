import React from 'react';
import img1 from '../../../assets/banner-img-1.png'
import img2 from '../../../assets/banner-img-1.png'

const Banner = () => {
    return (
        <div className='mt-20 w-[90%] md:w-3/4 bg-gradient-to-b from-gray-200 via-gray-100 to-white  mx-auto border-3 rounded-xl border-white pt-10 '>
            <div>
                <h1 className='text-lg md:text-2xl font-semibold text-center pl-5 pr-5'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Lorem, ipsum.</h1>
                <p className='text-base text-gray-600 text-center pl-10 pr-10 '>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ducimus aliquid excepturi expedita sint consectetur qui repellendus non inventore veritatis laboriosam.</p>

            </div>
            <div className='flex justify-center items-center gap-2 mx-5'>

             
                                        
                    <label className="input  z-10 shadow-2xl border-2 border-gray-400 mt-10 rounded-full w-[200px]  md:w-[600px]   md:h-[50px] focus-within:outline-none focus-within:ring-0 input-bordered  ">
                        <svg className="h-[1.5em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                            <g
                            strokeLinejoin="round"
                            strokeLinecap="round"
                            strokeWidth="2.5"
                            fill="none"
                            stroke="currentColor"
                            >
                            <circle cx="11" cy="11" r="8"></circle>
                            <path d="m21 21-4.3-4.3"></path>
                            </g>
                        </svg>
                        <input className='md:text-[16px]  focus:outline-none focus:ring-0' type="search" required placeholder="Search by Doctor..." />
                        </label>

               




              

                <button className=' btn mt-8 w-[100px] bg-blue-600 text-white rounded-full'>Search</button>

              

            </div>




            <div className='flex flex-col md:flex-row mx-5 my-5 md:mx-30 md:my-10  gap-8 justify-center items-center'>

                      
                    <div className=''>
                        <img src={img1}></img>
                    </div>

               
               <div>
                
                  <img src={img2}></img>
               </div>
                

            </div>


            
        </div>
    );
};

export default Banner;