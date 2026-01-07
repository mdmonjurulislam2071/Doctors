
import { useOutletContext } from 'react-router';
import BookedDoctor from '../BookedDoctor/BookedDoctor';
import { toast, ToastContainer } from 'react-toastify';

const TotalAppointment = () => {

  
  
    const {bookedDoctor}=useOutletContext()
    console.log(bookedDoctor)





const showToast=()=>{
  const Toast=toast("Request Cancelled!");
  
  return Toast;
}





    return (
        <div className='w-3/4 mx-auto mt-10 pb-10'>
            <h1 className='text-lg md:text-2xl font-medium md:font-bold text-center  '>My Today Appointments</h1>
            <p className='text-center text-gray-600 '>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience.</p>

             <div>
               
               {
                bookedDoctor.map(doctor=><BookedDoctor showToast={showToast} bookedDoctor={bookedDoctor} doctor={doctor}></BookedDoctor>)
               }


             </div>

            <ToastContainer position='top-right' autoClose={3000}></ToastContainer>
            
            
        </div>
    );
};

export default TotalAppointment;