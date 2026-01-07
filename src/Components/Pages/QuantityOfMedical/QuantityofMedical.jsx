import React from 'react';
import logo1 from '../../../assets/success-doctor.png'
import logo2 from '../../../assets/success-patients.png'
import logo3 from '../../../assets/success-review.png'
import logo4 from '../../../assets/success-staffs.png'
import CountUp from 'react-countup';


const QuantityofMedical = () => {
    return (
        <div className='mt-25 w-[90%] md:w-3/4 mx-auto pb-10'>
            <h1 className='text-center text-lg md:text-2xl font-semibold md:font-bold mb-2'>We Provide Best Medical Services</h1>
            <p className='text-base text-gray-600 text-center'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Vel, provident!</p>




            <div className='grid grid-cols-2 md:grid-cols-4 gap-5 mt-5 md:mx-20 lg:mx-30'>
                <div className='bg-white px-5 py-5 rounded-xl' >
                  <img className='w-10 mb-2' src={logo1}/>
                  <h1 className='text-lg md:text-3xl font-bold'><CountUp start={0} end={100} duration={10} enableScrollSpy></CountUp>+</h1>
                  <p className='text-base text-gray-600'>Total Doctors</p>


                </div>

                <div className='bg-white px-5 py-5 rounded-xl' >
                  <img className='w-10 mb-2' src={logo2}/>
                  <h1 className='text-lg md:text-3xl font-bold'><CountUp start={0} duration={10} end={2000} enableScrollSpy></CountUp>+</h1>
                  <p className='text-base text-gray-600'>Total Patients</p>


                </div>
                <div className='bg-white px-5 py-5 rounded-xl' >
                  <img className='w-10 mb-2' src={logo3}/>
                  <h1 className='text-lg md:text-3xl font-bold'><CountUp start={1200} duration={10} end={1345} enableScrollSpy></CountUp>+</h1>
                  <p className='text-base text-gray-600'>Total Reviews</p>


                </div>
                <div className='bg-white px-5 py-5 rounded-xl' >
                  <img className='w-10 mb-2' src={logo4}/>
                  <h1 className='text-lg md:text-3xl font-bold'><CountUp start={3000} duration={10} end={3567} enableScrollSpy></CountUp>+</h1>
                  <p className='text-base text-gray-600'>Total Staff</p>


                </div>
                
            </div>

        
        </div>
    );
};

export default QuantityofMedical;