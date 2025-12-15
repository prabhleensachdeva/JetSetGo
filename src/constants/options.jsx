export const SelectTravelsList = [
    {
      id: 1,
      title: 'Just Me',
      desc: 'Embark on a personal journey of discovery',
      icon: '✈️',
      people: '1'
    },
    {
      id: 2,
      title: 'A Couple ',
      desc: 'Explore the world side-by-side with your partner',
      icon: '',
      people: '2 People'
    },
    {
      id: 3,
      title: 'Family',
      desc: 'A fun-filled getaway with your loved ones',
      icon: '',
      people: '3 to 5 People'
    },
    {
      id: 4,
      title: 'Friends',
      desc: 'Laughs, chaos, and unforgettable memories',
      icon: '⛵️',
      people: '5 to 10 People'
    }
  ];
  
  export const SelectBudgetOptions = [
  {
    id: 1,
    title: 'Cheap ',
    desc: 'Big adventures, small price tag',
  },
  {
    id: 2,
    title: 'Standard',
    desc: 'The sweet spot of cost and ease',
  },
  {
    id: 3,
    title: 'Luxurious',
    desc: 'Treat yourself! you’ve earned it',
  }
];

export const AI_PROMPT = `
Generate a JSON response only.

I want a travel itinerary and hotel suggestions based on the following:

- Destination: {location}
- Duration: {totalDays} days
- Budget: {budget}
- Travelers: {traveler}

🧳 Return a **valid JSON object** with two main sections:

1. "hotels" → Array of 3 recommended hotels (include name, address, rating, price, and image)
2. "itinerary" → Array of objects for each day with 3-5 activities. Each activity should include:

- placeName (string)
- startTime (e.g., "9:00 AM")
- TimeToTravel (e.g., "2 hours")
- PlaceDetails (one-line description)
- GeoCoordinates (latitude,longitude)
- ticketPricing (if applicable)
- rating (e.g., "4.5")
- PlaceImageURL (a placeholder like "https://example.com/image.jpg")

💡 Output format:
{
  "hotels": [
    {
      "HotelName": "Hotel Le Marais",
      "HotelAddress": "123 Rue de Paris, 75001 Paris, France",
      "Price": "$120–$180 per night",
      "Rating": "4.5",
      "Description": "Elegant hotel near the Louvre with modern amenities.",
      "HotelImageURL": "https://example.com/hotel1.jpg"
    },
    ...
  ],
  "itinerary": [
    {
      "Day": "Day 1",
      "plan": [
        {
          "placeName": "Eiffel Tower",
          "startTime": "9:00 AM",
          "TimeToTravel": "1.5 hours",
          "PlaceDetails": "Enjoy panoramic views of Paris.",
          "GeoCoordinates": "48.8584,2.2945",
          "ticketPricing": "$25",
          "rating": "4.8",
          "PlaceImageURL": "https://example.com/eiffel.jpg"
        },
        ...
      ]
    },
    ...
  ]
}

📌 Rules:
- Return only valid JSON — no explanations, markdown, or text before or after.
- Ensure time format is **"9:00 AM"** and **TimeToTravel** is in hours (e.g., "2 hours").
- Return 3–5 activities per day with realistic timing for each day.
`;