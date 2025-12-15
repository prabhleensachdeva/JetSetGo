import React from 'react';
import HotelCardItem from './HotelCardItem';

function Hotels({ trip }) {
    console.log("Hotels to render:", trip?.tripData?.hotels);
  return (
    <div>
      <h2 className="font-bold text-xl mt-5">Hotel Recommendation</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 mt-4">
        {trip?.tripData?.hotels?.map((hotel) => (
          <HotelCardItem hotel={hotel}/>
        ))}
      </div>
    </div>
  );
}

export default Hotels;