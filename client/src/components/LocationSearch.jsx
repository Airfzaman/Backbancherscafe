import React, { useRef, useState } from 'react';
import { Autocomplete } from '@react-google-maps/api';

const LocationSearch = ({ onSelect }) => {
  const autocompleteRef = useRef(null);
  const [input, setInput] = useState('');

  const handlePlaceChanged = () => {
    const place = autocompleteRef.current.getPlace();
    if (!place || !place.geometry) return;

    const address = place.formatted_address;
    const lat = place.geometry.location.lat();
    const lng = place.geometry.location.lng();
    onSelect(address, lat, lng);
  };

  return (
    <Autocomplete
      onLoad={(auto) => (autocompleteRef.current = auto)}
      onPlaceChanged={handlePlaceChanged}
    >
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Search location"
        className="border border-gray-300 px-4 py-2 rounded text-sm w-full"
      />
    </Autocomplete>
  );
};

export default LocationSearch;
