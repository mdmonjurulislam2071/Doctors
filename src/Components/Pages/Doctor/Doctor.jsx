import React from 'react';
import doctorImage from '../../../assets/doctor-sample.png'
import { Link } from 'react-router';

const Doctor = ({doctor}) => {


 
    


    
    return (
        <div className='w-[250px] md:w-[300px] rounded-xl  bg-white mb-5 '>
            <div className='flex justify-center items-center' >
                <img className='h-[250px] w-full px-5
                py-2 ' src={doctorImage} />
            </div>
            <div className='flex mx-2 justify-between mb-4'>
                <h1 className='px-2 md:px-4 py-1 rounded-2xl bg-gradient-to-r from-blue-300 to-green-300 text-green-900'>Available</h1>
                <h1 className='px-2 md:px-4 py-1 rounded-2xl bg-gradient-to-r from-yellow-600 to-green-950 text-white'>{doctor.experience} Experience</h1>
                
            </div>
            <div className='ml-10 mr-10 '>
                <h1 className='text-lg font-medium md:text-xl md:font-semibold '>{doctor.name}</h1>
                <p className='text-gray-600 pb-2 border-gray-500 border-b-2 border-dashed'>{doctor.education }</p>
                <p className='text-gray-500'>Reg No: {doctor.registrationNumber}</p>
             

            </div>
             <div>
              <Link to={`doctorprofiledetail/${doctor.id}`}>  <button className='text-blue-700 px-10 rounded-full ml-15 my-5 py-1 border-2 border-blue-700 flex cursor-pointer hover:bg-green-600 hover:text-white justify-center items-center'>View Detail</button></Link>
              </div>
            
        </div>
    );
};

export default Doctor;