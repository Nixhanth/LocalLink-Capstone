import React, { useEffect, useState } from 'react';
import { GoogleMap, useLoadScript, Marker } from '@react-google-maps/api';
import './ShopMap.css';

const mapContainerStyle = {
  width: '100%',
  height: '80vh'
};

const defaultCenter = {
  lat: 12.9716,
  lng: 77.5946,
};

const ShopMap = () => {
  const [shops, setShops] = useState([]);
  const [userPosition, setUserPosition] = useState(null);

  const { isLoaded } = useLoadScript({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_KEY,
  });

  useEffect(() => {
    fetch('/api/shops')
      .then(res => res.json())
      .then(setShops);

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setUserPosition({
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
          });
        },
        (err) => {
          console.error('Geolocation error', err);
        }
      );
    }
  }, []);

  if (!isLoaded) return <p>Loading Map...</p>;

  return (
    <div className="map-container">
      <h2>📍 Nearby Shops</h2>
      <GoogleMap
        mapContainerStyle={mapContainerStyle}
        zoom={14}
        center={userPosition || defaultCenter}
      >
        {userPosition && (
          <Marker
            position={userPosition}
            icon={{
              url: 'http://maps.google.com/mapfiles/ms/icons/blue-dot.png',
              scaledSize: new window.google.maps.Size(40, 40),
            }}
          />
        )}
        {shops.map((shop) => (
          <Marker
            key={shop._id}
            position={{
              lat: shop.location.coordinates[1],
              lng: shop.location.coordinates[0],
            }}
            title={shop.name}
          />
        ))}
      </GoogleMap>
    </div>
  );
};

export default ShopMap;