import { Button } from '@/components/ui/button';
import { GetPlaceDetails } from '@/service/GlobalApi';
import React, { useEffect, useState } from 'react';
import { IoShareOutline } from "react-icons/io5";

function InfoSection({ trip }) {
  const [photoUrl, setPhotoUrl] = useState('/placeholder.jpg');

  useEffect(() => {
    if (trip?.userSelection?.location?.label) {
      GetPlacePhoto();
    }
  }, [trip]);

  const GetPlacePhoto = async () => {
    try {
      const data = {
        textQuery: trip?.userSelection?.location?.label,
      };
      const resp = await GetPlaceDetails(data);

      const photoName = resp?.data?.places?.[0]?.photos?.[0]?.name;
      if (!photoName) {
        console.warn("⚠️ No photo available for:", trip?.userSelection?.location?.label);
        return;
      }
      const photoUrl = `https://places.googleapis.com/v1/${photoName}/media?key=${import.meta.env.VITE_GOOGLE_PLACE_API_KEY}&maxWidthPx=1000`;

      setPhotoUrl(photoUrl);
    } catch (err) {
      console.error(" Failed to fetch photo:", err);
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4">
      <div className="flex flex-col items-center gap-6">
        <img
          src={photoUrl}
          className="w-full h-[240px] md:h-[300px] lg:h-[340px] object-cover rounded-xl"
          alt="Place"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = '/placeholder.jpg';
          }}
        />
        <div className="flex flex-col lg:flex-row items-center justify-between w-full gap-4">
          <div className="flex flex-col gap-2">
            <h2 className="font-bold text-2xl text-center md:text-left">
              {trip?.userSelection?.location?.label}
            </h2>
            <div className="flex gap-3 flex-wrap justify-center md:justify-start text-xs md:text-md text-gray-500">
              <span className="p-1 px-3 bg-gray-200 rounded-full">{trip?.userSelection?.noOfDays} Day</span>
              <span className="p-1 px-3 bg-gray-200 rounded-full">{trip?.userSelection?.budget} Budget</span>
              <span className="p-1 px-3 bg-gray-200 rounded-full">Number of Travelers: {trip?.userSelection?.Traveler}</span>
            </div>
          </div>
          <div className="flex justify-center mt-4">
          <Button
          variant="ghost"
          className="hover:bg-gray-100 p-3 rounded-full"
           onClick={() => {
          if (navigator.share) {
           navigator.share({
           title: 'JetSetGo Trip',
           text: 'Check out this trip itinerary!',
           url: window.location.href,
           }).catch((error) => console.error('Sharing failed', error));
          } else {
          navigator.clipboard.writeText(window.location.href);
          alert('Link copied to clipboard! Share it manually.');
          }
        }}
       >
      <IoShareOutline />
      </Button>
      </div>
      </div>
      </div>
    </div>
  );
}

export default InfoSection;