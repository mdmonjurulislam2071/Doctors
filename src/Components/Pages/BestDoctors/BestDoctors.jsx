import React, { useEffect, useState } from 'react';
import Doctor from '../Doctor/Doctor';

const BestDoctors = () => {

    const [doctors, setDoctors] = useState([]);
    const [showAll, setShowAll] = useState(false); // toggle state

    useEffect(() => {
        fetch('Doctors.json')
            .then(res => res.json())
            .then(data => setDoctors(data));
    }, []);

    // initial 6 doctors, otherwise all
    const visibleDoctors = showAll ? doctors : doctors.slice(0, 3);

    const handleToggle = () => setShowAll(!showAll);

    return (
        <div className='w-3/4 mx-auto mt-20'> 

            <h1 className='text-center font-semibold text-lg md:text-2xl'>Our Best Doctors</h1>
            <p className='text-center text-gray-800 mx-5 md:mx-10'>
                Lorem, ipsum dolor sit amet consectetur adipisicing elit. Excepturi inventore corporis quis porro? Odit, reiciendis voluptatum eos possimus provident cupiditate!
            </p>

            <div className='mt-10 flex justify-center flex-col items-center md:grid md:grid-cols-2 lg:grid-cols-3 gap-5'>
                {visibleDoctors.map(doctor => (
                    <Doctor key={doctor.id} doctor={doctor}></Doctor>
                ))}
            </div>

            {doctors.length > 6 && (
                <div className='flex justify-center mt-10'>
                    <button
                        onClick={handleToggle}
                        className='bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-800'
                    >
                        {showAll ? "Show Less" : "Show More >"}
                    </button>
                </div>
            )}

        </div>
    );
};

export default BestDoctors;
