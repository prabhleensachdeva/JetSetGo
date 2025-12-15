import { db } from '@/service/firebaseConfig';
import UserTripCardItem from '@/view-trip/[tripId]/components/UserTripCardItem';
import { collection, getDocs, query, where } from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function MyTrips() {
  const navigate = useNavigate(); 
  const [userTrips, setUserTrips] = useState([]);

  useEffect(() => {
    GetUserTrips();
  }, []);

  const GetUserTrips = async () => {
    const storedUser = JSON.parse(localStorage.getItem('user')); 
    if (!storedUser) {
      navigate('/');
      return;
    }
    
    const q = query(
      collection(db, 'AITrips'),
      where('userEmail', '==', storedUser.email)
    );

    try {
      const querySnapshot = await getDocs(q);
      const tripsArray = [];
      querySnapshot.forEach((doc) => {
        tripsArray.push({ id: doc.id, ...doc.data() });
      });
      setUserTrips(tripsArray);
    } 
    catch (error) {
      console.error("Failed to fetch trips:", error);
    }
  };

  return (
    <div className="w-full flex justify-center">
      <div className="w-full max-w-6xl px-4 sm:px-6 md:px-10 mt-10">
        <h2 className="font-bold text-3xl text-center">My Trips</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 mt-10 max-w-6xl mx-auto w-full">
          {userTrips?.length > 0 ? (
            userTrips.map((trip) => (
              <UserTripCardItem key={trip.id} trip={trip} />
            ))
          ) : (
            Array(6).fill(null).map((_, index) => (
              <div
                key={index}
                className="h-[220px] w-full max-w-[250px] bg-slate-200 animate-pulse rounded-xl mx-auto "
              ></div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default MyTrips;