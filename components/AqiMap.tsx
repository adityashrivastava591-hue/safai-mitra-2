import React, { useState } from 'react';
import { Map, AdvancedMarker, InfoWindow } from '@vis.gl/react-google-maps';
import type { MapLocationData } from '../types';
import { getAqiColorHex } from '../constants';

interface AqiMapProps {
    locations: MapLocationData[];
}

const AqiMap: React.FC<AqiMapProps> = ({ locations }) => {
    const [selectedMarkerId, setSelectedMarkerId] = useState<string | null>(null);

    const handleMarkerClick = (locationId: string) => {
        setSelectedMarkerId(locationId);
    };
    
    const selectedLocation = locations.find(loc => loc.id === selectedMarkerId);

    // Center of Delhi-NCR
    const mapCenter = { lat: 28.6139, lng: 77.2090 };

    return (
        <div style={{ height: '100%', width: '100%' }}>
            <Map
                zoom={10}
                center={mapCenter}
                mapId="satellite_map" // Custom ID for styling if needed, or use mapTypeId
                mapTypeId="satellite"
                disableDefaultUI={true}
                zoomControl={true}
            >
                {locations.map((location) => (
                    <AdvancedMarker
                        key={location.id}
                        position={{ lat: location.lat, lng: location.lng }}
                        onClick={() => handleMarkerClick(location.id)}
                    >
                        <div 
                            className="w-5 h-5 rounded-full border-2 border-white dark:border-gray-800 shadow-lg cursor-pointer transition-transform hover:scale-125"
                            style={{ backgroundColor: getAqiColorHex(location.aqi) }}
                            aria-label={`${location.name}: AQI ${location.aqi}`}
                         />
                    </AdvancedMarker>
                ))}
                
                {selectedLocation && (
                    <InfoWindow
                        position={{ lat: selectedLocation.lat, lng: selectedLocation.lng }}
                        onCloseClick={() => setSelectedMarkerId(null)}
                        pixelOffset={[0,-20]}
                    >
                        <div className="p-1 text-gray-900">
                            <h4 className="font-semibold">{selectedLocation.name}</h4>
                            <p>AQI: <strong style={{ color: getAqiColorHex(selectedLocation.aqi) }}>{selectedLocation.aqi}</strong></p>
                        </div>
                    </InfoWindow>
                )}
            </Map>
        </div>
    );
};

export default AqiMap;
