
import React, { useState } from 'react';
import { QrCode, Download, Share2, Camera, User, Phone, Mail, Copy, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';

const QRCodeSharing: React.FC = () => {
  const [contactInfo, setContactInfo] = useState({
    name: 'John Doe',
    phone: '+1 (555) 123-4567',
    email: 'john.doe@connectwave.com',
    bio: 'Software Engineer at ConnectWave'
  });
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  // Mock QR code data (in a real app, this would be generated)
  const qrCodeData = `BEGIN:VCARD
VERSION:3.0
FN:${contactInfo.name}
TEL:${contactInfo.phone}
EMAIL:${contactInfo.email}
NOTE:${contactInfo.bio}
END:VCARD`;

  const handleGenerateQR = () => {
    toast({
      title: "QR Code Generated",
      description: "Your contact QR code has been updated with the latest information.",
    });
  };

  const handleDownloadQR = () => {
    toast({
      title: "QR Code Downloaded",
      description: "Your QR code has been saved to your device.",
    });
  };

  const handleShareQR = () => {
    toast({
      title: "QR Code Shared",
      description: "QR code sharing options opened.",
    });
  };

  const handleScanQR = () => {
    toast({
      title: "QR Scanner Opened",
      description: "Point your camera at a QR code to scan contact information.",
    });
  };

  const handleCopyContact = () => {
    navigator.clipboard.writeText(qrCodeData);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast({
      title: "Contact Copied",
      description: "Contact information copied to clipboard.",
    });
  };

  return (
    <div className="h-full">
      <Tabs defaultValue="generate" className="h-full">
        <TabsList className="grid w-full grid-cols-2 mb-4">
          <TabsTrigger value="generate">Generate QR</TabsTrigger>
          <TabsTrigger value="scan">Scan QR</TabsTrigger>
        </TabsList>

        <TabsContent value="generate" className="space-y-6">
          {/* Contact Information Form */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-medium text-gray-900 mb-4 flex items-center">
              <User className="w-4 h-4 mr-2" />
              Your Contact Information
            </h3>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  value={contactInfo.name}
                  onChange={(e) => setContactInfo({...contactInfo, name: e.target.value})}
                  placeholder="Enter your full name"
                />
              </div>
              
              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                  <Input
                    id="phone"
                    value={contactInfo.phone}
                    onChange={(e) => setContactInfo({...contactInfo, phone: e.target.value})}
                    placeholder="Enter your phone number"
                    className="pl-10"
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="email">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                  <Input
                    id="email"
                    value={contactInfo.email}
                    onChange={(e) => setContactInfo({...contactInfo, email: e.target.value})}
                    placeholder="Enter your email address"
                    className="pl-10"
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="bio">Bio (Optional)</Label>
                <Input
                  id="bio"
                  value={contactInfo.bio}
                  onChange={(e) => setContactInfo({...contactInfo, bio: e.target.value})}
                  placeholder="Brief description about yourself"
                />
              </div>
            </div>
          </div>

          {/* QR Code Display */}
          <div className="bg-white border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
            <div className="w-48 h-48 bg-gray-100 rounded-lg mx-auto mb-4 flex items-center justify-center">
              <QrCode className="w-32 h-32 text-gray-400" />
            </div>
            <p className="text-sm text-gray-600 mb-4">
              Your contact QR code will appear here
            </p>
            
            <div className="flex flex-col sm:flex-row gap-2 justify-center">
              <Button onClick={handleGenerateQR} className="bg-blue-500 hover:bg-blue-600">
                <QrCode className="w-4 h-4 mr-2" />
                Generate QR Code
              </Button>
              <Button onClick={handleDownloadQR} variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
              <Button onClick={handleShareQR} variant="outline">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-medium text-gray-900 mb-3">Quick Actions</h4>
            <div className="flex space-x-2">
              <Button onClick={handleCopyContact} variant="outline" size="sm">
                {copied ? <Check className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
                {copied ? 'Copied!' : 'Copy Contact'}
              </Button>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="scan" className="space-y-6">
          {/* QR Scanner */}
          <div className="bg-gray-900 rounded-lg p-8 text-center">
            <div className="w-64 h-64 border-4 border-white border-dashed rounded-lg mx-auto mb-4 flex items-center justify-center">
              <Camera className="w-16 h-16 text-white" />
            </div>
            <p className="text-white mb-4">Position QR code within the frame</p>
            <Button onClick={handleScanQR} className="bg-blue-500 hover:bg-blue-600">
              <Camera className="w-4 h-4 mr-2" />
              Start Scanning
            </Button>
          </div>

          {/* Scan Instructions */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <h4 className="font-medium text-gray-900 mb-2">Scanning Tips</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Hold your device steady</li>
              <li>• Ensure good lighting</li>
              <li>• Keep QR code within the frame</li>
              <li>• Move closer or further if needed</li>
            </ul>
          </div>

          {/* Recent Scans */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h4 className="font-medium text-gray-900 mb-3">Recent Scans</h4>
            <div className="space-y-2">
              {[
                { name: 'Sarah Wilson', time: '2 minutes ago' },
                { name: 'Alex Chen', time: '1 hour ago' },
                { name: 'Emma Davis', time: 'Yesterday' }
              ].map((scan, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-white rounded border">
                  <span className="text-sm font-medium">{scan.name}</span>
                  <span className="text-xs text-gray-500">{scan.time}</span>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default QRCodeSharing;
