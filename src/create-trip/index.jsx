import React, { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import GooglePlacesAutocomplete from 'react-google-places-autocomplete';
import { AI_PROMPT, SelectBudgetOptions } from '@/constants/options';
import { SelectTravelsList } from '@/constants/options';
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { chatSession } from '@/service/AIModal';
import { db } from '../service/firebaseConfig';
import { setDoc, doc } from "firebase/firestore";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { useNavigate } from 'react-router-dom';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { FcGoogle } from "react-icons/fc";
import { useGoogleLogin } from '@react-oauth/google';
import axios from 'axios';

function CreateTrip() {
  const [place, setPlace] = useState();
  const [formData, setFormData] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleInputChange = (name, value) => {
    setFormData({ ...formData, [name]: value });
  };

  useEffect(() => {
    console.log(formData);
  }, [formData]);

  const login = useGoogleLogin({
    onSuccess: (codeResp) => GetUserProfile(codeResp),
    onError: (error) => console.log(error)
  });

  const OnGenerateTrip = async () => {
    const user = localStorage.getItem('user');
    if (!user) {
      setOpenDialog(true);
      return;
    }

    if (!formData?.location || !formData?.budget || !formData?.Traveler) {
      toast("Please enter all details!");
      return;
    }

    setLoading(true);
    const FINAL_PROMPT = AI_PROMPT
      .replace('{location}', formData.location?.label)
      .replace('{totalDays}', formData.noOfDays)
      .replace('{traveler}', formData.Traveler)
      .replace('{budget}', formData.budget)
      .replace('{totalDays}', formData.noOfDays);

    const result = await chatSession.sendMessage(FINAL_PROMPT);
    console.log("--", result?.response?.text());
    setLoading(false);
    SaveAiTrip(result?.response?.text());
  };

  const SaveAiTrip = async (TripData) => {
    setLoading(true);
    const user = JSON.parse(localStorage.getItem('user'));
    const docId = Date.now().toString();

    await setDoc(doc(db, "AITrips", docId), {
      userSelection: formData,
      tripData: JSON.parse(TripData),
      userEmail: user?.email,
      id: docId,
    });
    setLoading(false);
    navigate('/view-trip/' + docId);
  };

  const GetUserProfile = (tokenInfo) => {
    axios.get(`https://www.googleapis.com/oauth2/v1/userinfo?access_token=${tokenInfo?.access_token}`, {
      headers: {
        Authorization: `Bearer ${tokenInfo?.access_token}`,
        Accept: 'application/json'
      }
    }).then((resp) => {
      console.log(resp);
      localStorage.setItem('user', JSON.stringify(resp.data));
      setOpenDialog(false);
      OnGenerateTrip();
    });
  };

  return (
    <div className='min-w-screen sm:px-10 md:px-32 lg:px-56 xl:px-72 px-5 mt-10'>
      <h2 className='font-bold text-center text-3xl'>Tell us your travel preference 🏝️✈️</h2>
      <p className='text-center mt-3 text-[#6c6767] text-xl'>
        Simply share a few details, and our trip planner will create a personalized itinerary tailored to your preferences.
      </p>

      <div className='mt-20'>
        <div>
          <h3 className='text-xl my-8 font-medium'>What destination are you interested in?</h3>
          <GooglePlacesAutocomplete
            apiKey={import.meta.env.VITE_GOOGLE_PLACE_API_KEY}
            selectProps={{
              place,
              onChange: (v) => {
                setPlace(v);
                handleInputChange('location', v);
              },
            }}
          />
        </div>

        <div>
          <h3 className='text-xl my-8 font-medium'>How many days are you planning to stay?</h3>
          <Input
            id="noOfDays"
            name="noOfDays"
            placeholder="Ex.3"
            type="number"
            className="w-full px-4 py-2 text-sm border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
            onChange={(e) => handleInputChange('noOfDays', e.target.value)}
          />
        </div>
      </div>

      <div>
        <h3 className='text-xl my-8 font-medium'>How would you like to manage your travel expenses?</h3>
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 mt-5'>
          {SelectBudgetOptions.map((item, index) => (
            <div
              key={index}
              onClick={() =>
                handleInputChange('budget', formData?.budget === item.title ? null : item.title)
              }
              className={`p-4 border rounded-lg cursor-pointer hover:shadow-lg transition-all duration-200 ${
                formData?.budget === item.title ? 'border-blue-500 border-3' : 'border-black'
              }`}
            >
              <h2 className='font-bold text-lg'>{item.title}</h2>
              <h2 className='text-sm text-gray-500'>{item.desc}</h2>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className='text-xl my-8 font-medium'>Who will accompany you on your journey?</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 mt-5">
          {SelectTravelsList.map((item, index) => (
            <div
              key={index}
              onClick={() =>
                handleInputChange('Traveler', formData?.Traveler === item.people ? null : item.people)
              }
              className={`p-4 border rounded-md cursor-pointer hover:shadow-lg transition-all duration-200 ${
                formData?.Traveler === item.people ? 'border-blue-500 border-3' : 'border-black'
              }`}
            >
              <h2 className='font-bold text-lg'>{item.title}</h2>
              <h2 className='text-sm text-gray-500'>{item.desc}</h2>
            </div>
          ))}
        </div>
      </div>

      <div className='my-8 justify-center flex'>
        <Button
          className='bg-black text-white cursor-pointer'
          disabled={loading}
          onClick={OnGenerateTrip}
        >
          {loading ? (
            <AiOutlineLoading3Quarters className='h-7 w-7 animate-spin' />
          ) : (
            'Generate Trip'
          )}
        </Button>
      </div>

      <Dialog open={openDialog} onOpenChange={setOpenDialog}>
        <DialogContent className="bg-white">
          <div className="flex justify-center">
            <img src="/logo.svg" alt="JetSetGo Logo" className="w-24 my-4" />
          </div>

          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-center">
              Sign In With Google
            </DialogTitle>
            <DialogDescription className="text-center text-sm text-gray-600">
              Sign in to the App with Google authentication securely
            </DialogDescription>
          </DialogHeader>

          <Button
            onClick={login}
            className="w-full mt-5 bg-black text-white cursor-pointer flex gap-4 items-center justify-center"
          >
            <FcGoogle className="h-7 w-7" />
            Sign In With Google
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default CreateTrip;