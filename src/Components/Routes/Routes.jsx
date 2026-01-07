
import { createBrowserRouter } from "react-router";
import Root from "../Root/Root";
import Home from "../Home/Home";
import DoctorsProfileDetais from "../Pages/DoctorsProfileDetais/DoctorsProfileDetais";
import TotalAppointment from "../Pages/TotalAppointment/TotalAppointment";
export const router = createBrowserRouter([
  {
    path: "/",
    Component:Root,
    children:[

       {
        index:true, path:'/',Component:Home
       },
       {
        path:'doctorprofiledetail/:id',
        loader:()=>fetch('Doctors.json'),
        Component:DoctorsProfileDetais

       },
       {
        path:'appointmentlist',
        Component:TotalAppointment
        
       },
       {
        path:'bookedlist',
        Component:TotalAppointment
       }


    ]
  },
 
]);