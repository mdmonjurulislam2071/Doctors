
import Header from '../Pages/Header/Header';
import { Outlet } from 'react-router';
import Footer from '../Pages/Footer/Footer';
import { useState } from 'react';
import ScrollToTop from '../Scroll/ScrollTop';

const Root = () => {



    const [bookedDoctor,setBockedDoctor]=useState([]);

   
    const handlAddDoctorToBookedLished=(doctor)=>{
        console.log("Added Doctor to bookedlist")
        setBockedDoctor([...bookedDoctor,doctor]);

    }
 console.log(bookedDoctor);


    return (

      
      
        <div className=''>
            
        <div className='bg-gray-200  min-h-screen flex flex-col '>
            <Header  ></Header>
             <ScrollToTop></ScrollToTop>

             
             <main className='grow'>
                <Outlet context={{handlAddDoctorToBookedLished,bookedDoctor,setBockedDoctor}}></Outlet>
           
             </main>
          
        </div>
         <Footer></Footer>
        
        </div>
        
        
        

        
    );
};

export default Root;