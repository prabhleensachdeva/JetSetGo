import React from 'react';
import PlaceCardItem from './PlaceCardItem';

function PlacesToVisit({ trip }) {
  return (
    <div>
      <h2 className="mt-10 font-bold text-lg">Places to Visit</h2>
      <div className="space-y-6">
        {trip?.tripData?.itinerary?.map((dayItem, index) => (
          <div key={index} className='grid grid-cols 2 gap-5'>
            <h3 className="font-semibold text-lg">{dayItem.Day}</h3>
            {dayItem.plan && Array.isArray(dayItem.plan) && dayItem.plan.length > 0 ? (
              <div className="space-y-2 mt-2">
                {dayItem.plan.map((place, i) => (
                  <div key={i}>
                    <p className="text-sm text-orange-600 font-semibold">{place.startTime}</p>
                    <PlaceCardItem place={place} />
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-400">No places listed for this day.</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default PlacesToVisit;