import React from 'react';
import { useOutletContext } from 'react-router';


const BookedDoctor = ({doctor,bookedDoctor,showToast}) => {

     const {setBockedDoctor}=useOutletContext()








          
    const handleCancelAppointment=()=>{

     
     
       
      const wantedDoctors=bookedDoctor.filter(x=>x.id!==doctor.id)
      console.log( 'Inner function',wantedDoctors)
      setBockedDoctor(wantedDoctors);
       showToast();


    }
    console.log('Outer function',bookedDoctor)



    return (
        <div className='bg-white px-10 py-5 mt-5 rounded-xl'>


           <div className='flex justify-between items-center flex-col md:flex-row '>
           <div>
             <h1 className='font-bold text-lg md:text-xl'>{doctor.name}</h1>
            <h1  className='font-bold text-gray-600 text-lg md:text-xl'>{doctor.education}</h1>
           </div>

            <div>
                 <h1 className='font-bold text-lg md:text-xl'>Consultation Fee : <span className='text-lg md:text-2xl font-medium text-blue-600 my-1'>Taka : 273  <span className='text-gray-500'>(incl. Vat)</span> Per consultation</span></h1>
                
            </div>





           </div>
           
           
                <button onClick={handleCancelAppointment} className='w-full mt-10 btn rounded-full text-red-600 md:text-lg py-2 border-2 border-red-600'>Cancel Appointment</button>
                
               
           

 
        </div>
    );
};

export default BookedDoctor;