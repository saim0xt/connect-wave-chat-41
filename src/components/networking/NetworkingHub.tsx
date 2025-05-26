
import React, { useState } from 'react';
import { Wifi, Users, QrCode, Share2, Download, Activity } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import NearbyDiscovery from './NearbyDiscovery';
import QRCodeSharing from './QRCodeSharing';
import SocialMediaIntegration from './SocialMediaIntegration';
import CommunityGroups from './CommunityGroups';
import ContactSync from './ContactSync';
import NetworkHealth from './NetworkHealth';

const NetworkingHub: React.FC = () => {
  return (
    <div className="h-full bg-white flex flex-col">
      {/* Header */}
      <div className="p-4 border-b bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
            <Wifi className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Advanced Networking</h1>
            <p className="text-sm text-gray-600">Connect, discover, and manage your network</p>
          </div>
        </div>
      </div>

      {/* Networking Tabs */}
      <div className="flex-1 p-4">
        <Tabs defaultValue="nearby" className="h-full">
          <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6 mb-4">
            <TabsTrigger value="nearby" className="text-xs">
              <Users className="w-4 h-4 mr-1" />
              Nearby
            </TabsTrigger>
            <TabsTrigger value="qr" className="text-xs">
              <QrCode className="w-4 h-4 mr-1" />
              QR Code
            </TabsTrigger>
            <TabsTrigger value="social" className="text-xs">
              <Share2 className="w-4 h-4 mr-1" />
              Social
            </TabsTrigger>
            <TabsTrigger value="communities" className="text-xs">
              <Users className="w-4 h-4 mr-1" />
              Groups
            </TabsTrigger>
            <TabsTrigger value="sync" className="text-xs">
              <Download className="w-4 h-4 mr-1" />
              Sync
            </TabsTrigger>
            <TabsTrigger value="health" className="text-xs">
              <Activity className="w-4 h-4 mr-1" />
              Health
            </TabsTrigger>
          </TabsList>

          <TabsContent value="nearby" className="h-full">
            <NearbyDiscovery />
          </TabsContent>

          <TabsContent value="qr" className="h-full">
            <QRCodeSharing />
          </TabsContent>

          <TabsContent value="social" className="h-full">
            <SocialMediaIntegration />
          </TabsContent>

          <TabsContent value="communities" className="h-full">
            <CommunityGroups />
          </TabsContent>

          <TabsContent value="sync" className="h-full">
            <ContactSync />
          </TabsContent>

          <TabsContent value="health" className="h-full">
            <NetworkHealth />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default NetworkingHub;
