import Places from './Places.jsx';
import { sortPlacesByDistance } from '../loc.js';
import { useState, useEffect } from 'react';
import {ErrorPage} from './ErrorPage.jsx';
import { fetchPlaces } from '../http.js';

export default function AvailablePlaces({ onSelectPlace }) {

  const [isFetching, setIsFetching] = useState(false);
  const [places, setPlaces] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {

    async function fetchPlacesData() {
      try{
        setIsFetching(true);
        const places = await fetchPlaces();
        navigator.geolocation.getCurrentPosition((position)=>{
          const sortedPlaces = sortPlacesByDistance(places, position.coords.latitude, position.coords.longitude);
          setPlaces(sortedPlaces);
          setIsFetching(false);
        });
      } catch (error) {
        console.error(error);
        setError(error.message);
        setIsFetching(false);
      }
    }

    fetchPlacesData();
  }, []);

  if (error) {
    return <ErrorPage message={error} />;
  }
  
  return (
    <Places
      title="Available Places"
      places={places}
      isLoading={isFetching}
      fallbackText="No places available."
      onSelectPlace={onSelectPlace}
    />
  );
}
