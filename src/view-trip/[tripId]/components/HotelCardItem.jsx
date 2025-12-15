import { GetPlaceDetails, PHOTO_REF_URL } from '@/service/GlobalApi';
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function HotelCardItem({ hotel, index }) {
    const [photoUrl, setPhotoUrl] = useState('/placeholder.jpg');
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (hotel?.HotelName) {
            GetPlacePhoto();
        }
    }, [hotel])

    const GetPlacePhoto = async () => {
        setIsLoading(true);
        try {
            const data = {
                textQuery: hotel?.HotelName
            };

            const resp = await GetPlaceDetails(data);
            console.log("Hotel API response for:", hotel?.HotelName, resp.data);

            const photoObj = resp?.data?.places?.[0]?.photos?.[0];

            if (!photoObj) {
                console.warn("No photos found for hotel:", hotel?.HotelName);
                return;
            }

            // Log the photo object structure for debugging
            console.log("Hotel photo object structure:", photoObj);

            let finalUrl = '';

            // Method 1: If using new Places API with 'name' field
            if (photoObj.name) {
                const photoReference = photoObj.name.split('/').pop();
                finalUrl = `https://maps.googleapis.com/maps/api/place/photo?maxwidth=1000&photoreference=${photoReference}&key=${import.meta.env.VITE_GOOGLE_PLACE_API_KEY}`;
            }
            // Method 2: If photo_reference is directly available
            else if (photoObj.photo_reference) {
                finalUrl = `https://maps.googleapis.com/maps/api/place/photo?maxwidth=1000&photoreference=${photoObj.photo_reference}&key=${import.meta.env.VITE_GOOGLE_PLACE_API_KEY}`;
            }
            // Method 3: If using different API structure
            else if (photoObj.photoReference) {
                finalUrl = `https://maps.googleapis.com/maps/api/place/photo?maxwidth=1000&photoreference=${photoObj.photoReference}&key=${import.meta.env.VITE_GOOGLE_PLACE_API_KEY}`;
            }

            if (!finalUrl) {
                console.error("Could not construct hotel photo URL. Photo object:", photoObj);
                return;
            }

            console.log("Final hotel photo URL:", finalUrl);

            // Test the image URL before setting it
            const img = new Image();
            img.onload = () => {
                console.log("Hotel image loaded successfully for:", hotel?.HotelName);
                setPhotoUrl(finalUrl);
            };
            img.onerror = (error) => {
                console.error("Failed to load hotel image for:", hotel?.HotelName, error);
                console.error("Hotel URL that failed:", finalUrl);
                // Keep placeholder image
            };
            img.src = finalUrl;

        } catch (err) {
            console.error("Error fetching hotel photo for:", hotel?.HotelName, err);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <Link to={`https://www.google.com/maps/search/?api=1&query=${hotel.HotelName}, ${hotel.HotelAddress}`} target="_blank" rel="noopener noreferrer">
            <div key={index} className="border rounded-lg overflow-hidden shadow gap-5 hover:scale-105 transition-all duration-300 cursor-pointer">
                <div className="w-full h-[200px] bg-gray-200 flex items-center justify-center overflow-hidden">
                    {isLoading ? (
                        <div className="text-gray-500 text-sm">Loading...</div>
                    ) : (
                        <img
                            src={photoUrl}
                            alt={hotel.HotelName}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                                console.error("Hotel image onError triggered for:", hotel.HotelName);
                                console.error("Failed hotel URL:", e.target.src);
                                e.target.onerror = null;
                                e.target.src = '/placeholder.jpg';
                            }}
                            onLoad={() => {
                                console.log("Hotel image onLoad triggered for:", hotel.HotelName);
                            }}
                        />
                    )}
                </div>
                <div className="p-3 flex flex-col gap-2">
                    <h3 className="font-semibold">{hotel.HotelName}</h3>
                    <p className="text-sm text-gray-600">📍{hotel.HotelAddress}</p>
                    <p className="text-sm text-gray-500 mt-1">{hotel.Price}</p>
                    <p className="text-sm text-gray-500 mt-1">⭐{hotel.Rating}</p>
                </div>
            </div>
        </Link>
    );
}

export default HotelCardItem