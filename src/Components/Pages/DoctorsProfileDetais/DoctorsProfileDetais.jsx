import React from 'react';
import { useLoaderData,  useOutletContext,  useParams } from 'react-router';
import img from '../../../assets/doctor-sample.png'
import { BiAlarmExclamation } from "react-icons/bi";
import { toast, ToastContainer } from 'react-toastify';

const DoctorsProfileDetais = () => {

  const {id}=useParams();
  const converted=parseInt(id);
const datas=useLoaderData();
const data=datas.find(d=>d.id===converted);


const showToast=()=>{
  const Toast=toast("Appointment Accepted!");
  console.log('Booked is clicked');
  return Toast;
}




const {handlAddDoctorToBookedLished}=useOutletContext();

const handleBooked=()=>{
  showToast()
  handlAddDoctorToBookedLished(data)

}



 

    return (
      
        <div className=' w-[75%] mx-auto md:mx-40 pb-10'>

        <section className='mt-7 md:mt-15  bg-white mx-auto text-center px-5 md:px-10 py-3 md:py-6 rounded-lg mb-5'>
        <h1 className='text-lg md:text-2xl font-semibold'>Doctor’s Profile Details</h1>
        <p className='text-base text-gray-500 '>Lorem ipsum dolor sit amet consectetur. Sit enim blandit orci tortor amet ut. Suscipit sed est fermentum magna. Quis vitae tempus facilisis turpis imperdiet mattis donec dignissim volutpat.</p>



        </section>

        <section  className='flex gap-5 bg-white rounded-xl items-center'>
            
          
                 <img className='ml-10 mt-10 mb-10  ' src={img}></img>
                 
            
            <div>
                <h1 className='text-lg md:text-2xl font-medium md:font-bold my-2 '>{data.name}</h1>
                <h1 className='text-lg md:text-2xl font-medium text-gray-700 my-2'>{data.education}</h1>
                <h1 className='text-lg md:text-2xl font-medium text-gray-700 my-2'>{data.speciality}</h1>
                <h1 className='text-lg md:text-2xl font-medium text-gray-700 my-2'>Working at</h1>
                <h1 className='text-lg md:text-2xl font-medium md:font-bold my-3'>TMSS Medical College & Rafatullah Community Hospital, Bogura</h1>
                <h1 className='text-lg md:text-2xl font-medium text-gray-700 my-1 py-2 border-t-2 border-b-2 border-dashed border-gray-600 mr-10'>Reg No : {data.registrationNumber}</h1>
                <h1 className='font-bold text-lg md:text-xl'>Availability :<span  className='text-lg md:text-2xl font-medium text-yellow-600 my-1'> {data.availability}</span></h1>
                <h1 className='font-bold text-lg md:text-xl'>Consultation Fee : <span className='text-lg md:text-2xl font-medium text-blue-600 my-1'>Taka : 273  <span className='text-gray-500'>(incl. Vat)</span> Per consultation</span></h1>
                

            </div>

        </section>
        
        <section className='bg-white mt-10  rounded-lg '>
         <h1 className='text-center text-lg md:text-2xl font-bold pt-5 mb-2' >Book an Appointment</h1>
        <div className='flex justify-between mx-10 py-2 border-t-2 border-b-2 border-dashed border-gray-500'>
          <h1 className='text-lg md:text-xl font-semibold'>Availability</h1>
          <h1 className='bg-gray-300 text-green-600 w-[200px] pl-5 font-semibold rounded-lg'>Doctor Available Today</h1>
        </div>
        <div className='flex  justify-center items-center bg-amber-200 my-6 mx-10 rounded py-1 text-yellow-600 ' >
          <BiAlarmExclamation size={20} color='orange' />
          <h1 className=''>Due to high patient volume, we are currently accepting appointments for today only. We appreciate your understanding and cooperation.</h1>

        </div>
           
          <div className='flex justify-center  '>
             <button onClick={handleBooked}    className='bg-blue-600 mb-5 cursor-pointer hover:bg-green-800 text-white text-lg md:text-2xl font-medium md: font-bold px-5 py-1 rounded-lg'>Book Appointment Now</button>
          </div>

        </section>

           
           <ToastContainer position='top-right' autoClose={3000}></ToastContainer>

        
            
        </div>
    );
};

export default DoctorsProfileDetais;
