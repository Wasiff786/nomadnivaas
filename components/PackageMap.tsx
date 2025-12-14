import React from 'react';
import { MapPin, ExternalLink } from 'lucide-react';

interface PackageMapProps {
    region: string;
    coordinates?: {
        lat: number;
        lng: number;
    };
}

const PackageMap: React.FC<PackageMapProps> = ({ region, coordinates }) => {
    // Default coordinates if not provided
    const defaultCoords: Record<string, { lat: number; lng: number }> = {
        'Kashmir': { lat: 34.0837, lng: 74.7973 },
        'Goa': { lat: 15.2993, lng: 74.1240 },
        'Kerala': { lat: 9.9312, lng: 76.2673 },
        'Ladakh': { lat: 34.1526, lng: 77.5771 },
        'Rajasthan': { lat: 26.9124, lng: 75.7873 },
        'Himachal': { lat: 32.0842, lng: 77.1719 },
        'Uttarakhand': { lat: 30.0668, lng: 79.0193 },
        'Andaman': { lat: 11.7401, lng: 92.6586 },
        'North East': { lat: 25.4670, lng: 91.3662 }
    };

    const coords = coordinates || defaultCoords[region] || { lat: 20.5937, lng: 78.9629 };

    // Hardcoded Google Maps API key
    const apiKey = 'AIzaSyDJRDUati5uuzidYRSCEKD4U5vXXSuUFJQ';
    const mapUrl = `https://www.google.com/maps/embed/v1/place?key=${apiKey}&q=${coords.lat},${coords.lng}&zoom=8`;
    const openMapsUrl = `https://www.google.com/maps?q=${coords.lat},${coords.lng}`;

    return (
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
                <MapPin className="text-brand-orange" size={24} />
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Location</h3>
            </div>
            <div className="rounded-xl overflow-hidden h-64 relative">
                <iframe
                    title={`Map of ${region}`}
                    src={mapUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="rounded-xl"
                />
            </div>
            <div className="flex items-center justify-between mt-3">
                <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1">
                    <MapPin size={14} /> {region}, India
                </p>
                <a
                    href={openMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-medium text-purple-600 hover:text-purple-700 dark:text-purple-400 dark:hover:text-purple-300 transition-colors"
                >
                    <ExternalLink size={14} />
                    Open in Google Maps
                </a>
            </div>
        </div>
    );
};

export default PackageMap;

