import React from 'react';
import Banner from '../Pages/Banner/Banner';
import BestDoctors from '../Pages/BestDoctors/BestDoctors';
import QuantityofMedical from '../Pages/QuantityOfMedical/QuantityofMedical';

const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <BestDoctors></BestDoctors>
            <QuantityofMedical></QuantityofMedical>

        </div>
    );
};

export default Home;