import React from 'react';
import { Button } from '../ui/button';
import { Link } from 'react-router-dom';

function Hero() {
  return (
    <div className="flex flex-col items-center min-w-screen justify-center py-16 px-4 md:px-8 lg:px-16 mt-70 md:mt-60 lg:mt-50">
      <div className="max-w-4xl lg:max-w-6xl w-full text-center space-y-6">
        <h1 className="font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-tight">
          <span className="text-[#9f55c7]">Planning trips yourself? </span>
          <span className="inline">That's so last season: Let AI curate your next adventure.</span>
        </h1>

        <p className="text-base md:text-lg lg:text-xl text-gray-600 mx-auto mt-4 md:mt-6">
          Your personal trip planner that designs personalized itineraries based on your preferences, schedule, and budget.
        </p>

        <div className="mt-6 md:mt-8">
          <Link to="/create-trip">
            <Button className="bg-black text-white cursor-pointer justify-center w-36 md:w-40 lg:w-[165px] py-2 px-4">
              Get Started, It's Free
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Hero;