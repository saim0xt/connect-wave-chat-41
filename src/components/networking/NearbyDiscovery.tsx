
import React, { useState, useEffect } from 'react';
import { Radar, Users, MapPin, Plus, MessageSquare, Phone, Video, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from '@/hooks/use-toast';

interface NearbyUser {
  id: string;
  name: string;
  avatar: string;
  distance: string;
  status: 'online' | 'busy' | 'away';
  lastSeen: string;
  interests: string[];
}

const NearbyDiscovery: React.FC = () => {
  const [isDiscoveryEnabled, setIsDiscoveryEnabled] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [nearbyUsers, setNearbyUsers] = useState<NearbyUser[]>([]);
  const { toast } = useToast();

  const mockNearbyUsers: NearbyUser[] = [
    {
      id: '1',
      name: 'Sarah Wilson',
      avatar: '/placeholder.svg',
      distance: '15 meters',
      status: 'online',
      lastSeen: 'now',
      interests: ['Technology', 'Music', 'Travel']
    },
    {
      id: '2',
      name: 'Alex Chen',
      avatar: '/placeholder.svg',
      distance: '45 meters',
      status: 'busy',
      lastSeen: '2 min ago',
      interests: ['Gaming', 'Programming', 'Coffee']
    },
    {
      id: '3',
      name: 'Emma Davis',
      avatar: '/placeholder.svg',
      distance: '120 meters',
      status: 'online',
      lastSeen: 'now',
      interests: ['Art', 'Design', 'Photography']
    }
  ];

  const handleToggleDiscovery = (enabled: boolean) => {
    setIsDiscoveryEnabled(enabled);
    if (enabled) {
      toast({
        title: "Nearby Discovery Enabled",
        description: "You can now discover and be discovered by nearby users.",
      });
      startScanning();
    } else {
      toast({
        title: "Nearby Discovery Disabled",
        description: "You are no longer visible to nearby users.",
      });
      setNearbyUsers([]);
    }
  };

  const startScanning = async () => {
    setIsScanning(true);
    // Simulate scanning delay
    setTimeout(() => {
      setNearbyUsers(mockNearbyUsers);
      setIsScanning(false);
      toast({
        title: "Scan Complete",
        description: `Found ${mockNearbyUsers.length} users nearby.`,
      });
    }, 2000);
  };

  const handleConnect = (user: NearbyUser) => {
    toast({
      title: "Connection Request Sent",
      description: `Sent a connection request to ${user.name}.`,
    });
  };

  const handleMessage = (user: NearbyUser) => {
    toast({
      title: "Starting Chat",
      description: `Opening chat with ${user.name}.`,
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'busy': return 'bg-red-500';
      case 'away': return 'bg-yellow-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="h-full flex flex-col space-y-4">
      {/* Discovery Toggle */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-3">
            <Radar className="w-5 h-5 text-blue-600" />
            <div>
              <h3 className="font-medium text-gray-900">Nearby Discovery</h3>
              <p className="text-sm text-gray-600">Find and connect with users around you</p>
            </div>
          </div>
          <Switch
            checked={isDiscoveryEnabled}
            onCheckedChange={handleToggleDiscovery}
          />
        </div>
        
        {isDiscoveryEnabled && (
          <div className="flex items-center space-x-2">
            <Button
              onClick={startScanning}
              disabled={isScanning}
              size="sm"
              className="bg-blue-500 hover:bg-blue-600"
            >
              {isScanning ? (
                <>
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  Scanning...
                </>
              ) : (
                <>
                  <Radar className="w-4 h-4 mr-2" />
                  Scan Again
                </>
              )}
            </Button>
            <span className="text-sm text-gray-600">
              Last scan: {nearbyUsers.length > 0 ? 'Just now' : 'Never'}
            </span>
          </div>
        )}
      </div>

      {/* Privacy Notice */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
        <p className="text-sm text-yellow-800">
          <MapPin className="w-4 h-4 inline mr-1" />
          Your location is only shared with nearby users when discovery is enabled.
        </p>
      </div>

      {/* Nearby Users */}
      {isDiscoveryEnabled && (
        <div className="flex-1">
          <h3 className="font-medium text-gray-900 mb-3 flex items-center">
            <Users className="w-4 h-4 mr-2" />
            Nearby Users ({nearbyUsers.length})
          </h3>
          
          <ScrollArea className="h-full">
            {nearbyUsers.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 text-gray-500">
                <Radar className="w-12 h-12 mb-3 opacity-50" />
                <p className="text-sm">No users found nearby</p>
                <p className="text-xs text-gray-400">Try scanning again or move to a different location</p>
              </div>
            ) : (
              <div className="space-y-3">
                {nearbyUsers.map((user) => (
                  <div key={user.id} className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-start space-x-3">
                      <div className="relative">
                        <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-blue-500 rounded-full flex items-center justify-center">
                          <span className="text-white font-bold">
                            {user.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div className={`absolute -bottom-1 -right-1 w-4 h-4 ${getStatusColor(user.status)} border-2 border-white rounded-full`}></div>
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-medium text-gray-900">{user.name}</h4>
                          <span className="text-xs text-gray-500">{user.distance}</span>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">
                          {user.status === 'online' ? 'Online now' : `Last seen ${user.lastSeen}`}
                        </p>
                        
                        {/* Interests */}
                        <div className="flex flex-wrap gap-1 mb-3">
                          {user.interests.map((interest, index) => (
                            <span key={index} className="px-2 py-1 bg-gray-100 text-xs text-gray-600 rounded-full">
                              {interest}
                            </span>
                          ))}
                        </div>
                        
                        {/* Action Buttons */}
                        <div className="flex space-x-2">
                          <Button
                            onClick={() => handleConnect(user)}
                            size="sm"
                            variant="outline"
                            className="flex-1"
                          >
                            <Plus className="w-3 h-3 mr-1" />
                            Connect
                          </Button>
                          <Button
                            onClick={() => handleMessage(user)}
                            size="sm"
                            className="bg-blue-500 hover:bg-blue-600"
                          >
                            <MessageSquare className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </ScrollArea>
        </div>
      )}
    </div>
  );
};

export default NearbyDiscovery;
