import { GetPlaceDetails } from '@/service/GlobalApi';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function UserTripCardItem({ trip }) {
  const [photoUrl, setPhotoUrl] = useState('/placeholder.jpg');

  useEffect(() => {
    if (trip?.userSelection?.location?.label) {
      GetPlacePhoto();
    }
  }, [trip]);

  const GetPlacePhoto = async () => {
    try {
      const data = {
        textQuery: trip?.userSelection?.location?.label
      };
      const resp = await GetPlaceDetails(data);
      const fullPhotoName = resp?.data?.places?.[0]?.photos?.[0]?.name;

      if (!fullPhotoName) {
        console.warn("⚠️ No photo found for:", trip?.userSelection?.location?.label);
        return;
      }

      const photoReference = fullPhotoName.split('/').pop();
      const finalUrl = `https://maps.googleapis.com/maps/api/place/photo?maxwidth=1000&photoreference=${photoReference}&key=${import.meta.env.VITE_GOOGLE_PLACE_API_KEY}`;
      setPhotoUrl(finalUrl);
    } catch (error) {
      console.error("Failed to fetch photo for trip:", trip?.userSelection?.location?.label, error);
    }
  };

  return (
    <Link to={`/view-trip/${trip?.id}`}>
      <div className='hover:scale-105 transition-all rounded-xl overflow-hidden shadow-md'>
        <img
          src={photoUrl}
          alt={trip?.userSelection?.location?.label}
          className='object-cover w-full h-[220px]'
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = '/placeholder.jpg';
          }}
        />
        <div className="p-3">
          <h2 className='font-bold text-lg'>{trip?.userSelection?.location?.label}</h2>
          <h2 className='text-sm text-gray-500'>
            {trip?.userSelection.noOfDays} Days trip with {trip?.userSelection.budget} Budget
          </h2>
        </div>
      </div>
    </Link>
  );
}

export default UserTripCardItem;