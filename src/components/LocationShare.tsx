
import React, { useState, useEffect } from 'react';
import { MapPin, Clock, StopCircle, Navigation } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

interface LocationShareProps {
  isOpen: boolean;
  onClose: () => void;
  onShare: (duration: number, location: { lat: number; lng: number; address: string }) => void;
}

const LocationShare: React.FC<LocationShareProps> = ({
  isOpen,
  onClose,
  onShare
}) => {
  const [currentLocation, setCurrentLocation] = useState<{lat: number; lng: number; address: string} | null>(null);
  const [isSharing, setIsSharing] = useState(false);
  const [shareEndTime, setShareEndTime] = useState<Date | null>(null);
  const [timeRemaining, setTimeRemaining] = useState<string>('');

  const durations = [
    { label: '15 minutes', value: 15 },
    { label: '1 hour', value: 60 },
    { label: '8 hours', value: 480 },
  ];

  useEffect(() => {
    if (isOpen && !currentLocation) {
      getCurrentLocation();
    }
  }, [isOpen]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isSharing && shareEndTime) {
      interval = setInterval(() => {
        const now = new Date();
        const remaining = shareEndTime.getTime() - now.getTime();
        
        if (remaining <= 0) {
          setIsSharing(false);
          setShareEndTime(null);
          setTimeRemaining('');
        } else {
          const hours = Math.floor(remaining / (1000 * 60 * 60));
          const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
          setTimeRemaining(`${hours}h ${minutes}m remaining`);
        }
      }, 1000);
    }
    
    return () => clearInterval(interval);
  }, [isSharing, shareEndTime]);

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          
          // Simulate reverse geocoding
          const address = `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
          
          setCurrentLocation({
            lat: latitude,
            lng: longitude,
            address: address
          });
        },
        (error) => {
          console.error('Error getting location:', error);
          // Fallback to a default location
          setCurrentLocation({
            lat: 40.7128,
            lng: -74.0060,
            address: 'New York, NY'
          });
        }
      );
    }
  };

  const handleShareLocation = (duration: number) => {
    if (currentLocation) {
      const endTime = new Date();
      endTime.setMinutes(endTime.getMinutes() + duration);
      
      setIsSharing(true);
      setShareEndTime(endTime);
      onShare(duration, currentLocation);
      
      console.log(`Sharing location for ${duration} minutes`);
    }
  };

  const handleStopSharing = () => {
    setIsSharing(false);
    setShareEndTime(null);
    setTimeRemaining('');
    console.log('Stopped sharing location');
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <MapPin className="w-5 h-5" />
            <span>Share Live Location</span>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {currentLocation && (
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <Navigation className="w-4 h-4 text-blue-500" />
                <span className="font-medium">Current Location</span>
              </div>
              <p className="text-sm text-gray-600">{currentLocation.address}</p>
              
              {/* Simple map placeholder */}
              <div className="mt-3 h-32 bg-blue-100 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-8 h-8 text-blue-500 mx-auto mb-1" />
                  <p className="text-xs text-blue-600">Map Preview</p>
                </div>
              </div>
            </div>
          )}

          {!isSharing ? (
            <div className="space-y-3">
              <p className="text-sm text-gray-600">Choose how long to share your location:</p>
              {durations.map((duration) => (
                <button
                  key={duration.value}
                  onClick={() => handleShareLocation(duration.value)}
                  className="w-full p-3 text-left border rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-between"
                >
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-gray-500" />
                    <span>{duration.label}</span>
                  </div>
                  <span className="text-blue-500 text-sm">Share</span>
                </button>
              ))}
            </div>
          ) : (
            <div className="text-center space-y-4">
              <div className="bg-green-50 p-4 rounded-lg">
                <div className="flex items-center justify-center space-x-2 mb-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="font-medium text-green-700">Sharing Live Location</span>
                </div>
                <p className="text-sm text-green-600">{timeRemaining}</p>
              </div>
              
              <button
                onClick={handleStopSharing}
                className="w-full p-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors flex items-center justify-center space-x-2"
              >
                <StopCircle className="w-4 h-4" />
                <span>Stop Sharing</span>
              </button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default LocationShare;
