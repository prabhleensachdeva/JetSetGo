import { GetPlaceDetails } from '@/service/GlobalApi';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function PlaceCardItem({ place }) {
  const [photoUrl, setPhotoUrl] = useState('/placeholder.jpg');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (place?.placeName) {
      GetPlacePhoto();
    }
  }, [place]);

  const GetPlacePhoto = async () => {
    setIsLoading(true);
    try {
      const data = {
        textQuery: place.placeName
      };

      const resp = await GetPlaceDetails(data);
      console.log("API response for:", place.placeName, resp.data);

      const photoObj = resp?.data?.places?.[0]?.photos?.[0];

      if (!photoObj) {
        console.warn("No photos array found for:", place.placeName);
        return;
      }

      // Log the entire photo object to understand its structure
      console.log("Photo object structure:", photoObj);

      // Try different approaches based on the API response structure
      let finalUrl = '';

      // Method 1: If using new Places API (Text Search)
      if (photoObj.name) {
        // For new Places API, the name might be in format: places/[place_id]/photos/[photo_reference]
        const photoReference = photoObj.name.split('/').pop();
        finalUrl = `https://maps.googleapis.com/maps/api/place/photo?maxwidth=1000&photoreference=${photoReference}&key=${import.meta.env.VITE_GOOGLE_PLACE_API_KEY}`;
      }
      // Method 2: If photo_reference is directly available
      else if (photoObj.photo_reference) {
        finalUrl = `https://maps.googleapis.com/maps/api/place/photo?maxwidth=1000&photoreference=${photoObj.photo_reference}&key=${import.meta.env.VITE_GOOGLE_PLACE_API_KEY}`;
      }
      // Method 3: If using Places API (New) with different structure
      else if (photoObj.photoReference) {
        finalUrl = `https://maps.googleapis.com/maps/api/place/photo?maxwidth=1000&photoreference=${photoObj.photoReference}&key=${import.meta.env.VITE_GOOGLE_PLACE_API_KEY}`;
      }

      if (!finalUrl) {
        console.error("Could not construct photo URL. Photo object:", photoObj);
        return;
      }

      console.log("Final photo URL:", finalUrl);

      // Test if the URL is accessible before setting it
      const img = new Image();
      img.onload = () => {
        console.log("Image loaded successfully for:", place.placeName);
        setPhotoUrl(finalUrl);
      };
      img.onerror = (error) => {
        console.error("Failed to load image for:", place.placeName, error);
        console.error("URL that failed:", finalUrl);
        // Keep placeholder image
      };
      img.src = finalUrl;

    } catch (err) {
      console.error("Error fetching photo for:", place.placeName, err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Link to={`https://www.google.com/maps/search/?api=1&query=${place.placeName}`} target='_blank' rel='noopener noreferrer'>
      <div className='border rounded-xl p-3 mt-2 flex gap-5 hover:scale-105 transition-all hover:shadow-md cursor-pointer'>
        <div className="w-[130px] h-[130px] rounded-xl overflow-hidden bg-gray-200 flex items-center justify-center">
          {isLoading ? (
            <div className="text-gray-500 text-sm">Loading...</div>
          ) : (
            <img
              src={photoUrl}
              alt={place.placeName}
              className="w-full h-full object-cover"
              onError={(e) => {
                console.error("Image onError triggered for:", place.placeName);
                console.error("Failed URL:", e.target.src);
                e.target.onerror = null;
                e.target.src = '/placeholder.jpg';
              }}
              onLoad={() => {
                console.log("Image onLoad triggered for:", place.placeName);
              }}
            />
          )}
        </div>
        <div>
          <h2 className='font-bold text-lg'>{place.placeName}</h2>
          <p className='text-sm text-gray-500 mt-4'>{place.PlaceDetails}</p>
          <h2 className='font-med mt-2'>🕐 {place.TimeToTravel}</h2>
        </div>
      </div>
    </Link>
  );
}

export default PlaceCardItem;


