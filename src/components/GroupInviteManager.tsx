
import React, { useState } from 'react';
import { QrCode, Link, Copy, Share, Users, Clock, Shield, Download } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';

interface GroupInviteManagerProps {
  isOpen: boolean;
  onClose: () => void;
  groupName: string;
  groupId: string;
}

const GroupInviteManager: React.FC<GroupInviteManagerProps> = ({
  isOpen,
  onClose,
  groupName,
  groupId
}) => {
  const [inviteSettings, setInviteSettings] = useState({
    requireApproval: false,
    expiresIn: '7', // days, 0 = never
    maxUses: '0' // 0 = unlimited
  });
  const [showQR, setShowQR] = useState(false);
  const [inviteLink] = useState(`https://connectwave.app/invite/${groupId}?token=abc123def456`);

  const generateQRCode = () => {
    // Create a simple QR code representation
    const qrData = Array.from({ length: 21 }, (_, i) => 
      Array.from({ length: 21 }, (_, j) => Math.random() > 0.5)
    );
    return qrData;
  };

  const copyInviteLink = async () => {
    try {
      await navigator.clipboard.writeText(inviteLink);
      console.log('Invite link copied to clipboard');
    } catch (err) {
      console.error('Failed to copy invite link:', err);
    }
  };

  const shareInviteLink = async () => {
    const shareData = {
      title: `Join ${groupName}`,
      text: `You're invited to join ${groupName} on ConnectWave`,
      url: inviteLink
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.log('Share cancelled or failed:', err);
      }
    } else {
      copyInviteLink();
    }
  };

  const downloadQRCode = () => {
    // Create a canvas and draw the QR code
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = 300;
    canvas.width = size;
    canvas.height = size;
    
    // White background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, size, size);
    
    // Generate and draw QR pattern
    const qrData = generateQRCode();
    const cellSize = size / 21;
    
    ctx.fillStyle = '#000000';
    qrData.forEach((row, i) => {
      row.forEach((cell, j) => {
        if (cell) {
          ctx.fillRect(j * cellSize, i * cellSize, cellSize, cellSize);
        }
      });
    });

    // Download the image
    const link = document.createElement('a');
    link.download = `${groupName}-qr-code.png`;
    link.href = canvas.toDataURL();
    link.click();
    
    console.log('QR code downloaded');
  };

  const updateInviteSettings = () => {
    console.log('Invite settings updated:', inviteSettings);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Users className="w-5 h-5 text-green-600" />
            <span>Invite to Group</span>
          </DialogTitle>
          <p className="text-sm text-gray-500">Share invite link or QR code for {groupName}</p>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          {/* Invite Link Section */}
          <div>
            <h3 className="font-medium text-gray-900 mb-3 flex items-center space-x-2">
              <Link className="w-4 h-4" />
              <span>Invite Link</span>
            </h3>
            
            <div className="bg-gray-50 rounded-lg p-3 border">
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={inviteLink}
                  readOnly
                  className="flex-1 bg-transparent text-sm text-gray-700 focus:outline-none"
                />
                <button
                  onClick={copyInviteLink}
                  className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  title="Copy link"
                >
                  <Copy className="w-4 h-4" />
                </button>
                <button
                  onClick={shareInviteLink}
                  className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                  title="Share link"
                >
                  <Share className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* QR Code Section */}
          <div>
            <h3 className="font-medium text-gray-900 mb-3 flex items-center space-x-2">
              <QrCode className="w-4 h-4" />
              <span>QR Code</span>
            </h3>
            
            {!showQR ? (
              <button
                onClick={() => setShowQR(true)}
                className="w-full p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-green-500 hover:bg-green-50 transition-colors flex items-center justify-center space-x-2"
              >
                <QrCode className="w-5 h-5 text-green-600" />
                <span className="font-medium text-green-600">Generate QR Code</span>
              </button>
            ) : (
              <div className="text-center">
                <div className="inline-block p-4 bg-white border rounded-lg shadow-sm">
                  {/* Simple QR Code representation */}
                  <div className="w-48 h-48 mx-auto bg-white border grid grid-cols-21 gap-0">
                    {generateQRCode().map((row, i) => 
                      row.map((cell, j) => (
                        <div 
                          key={`${i}-${j}`} 
                          className={`w-2 h-2 ${cell ? 'bg-black' : 'bg-white'}`}
                        />
                      ))
                    )}
                  </div>
                  
                  <div className="mt-3 flex justify-center space-x-2">
                    <button
                      onClick={downloadQRCode}
                      className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download</span>
                    </button>
                    <button
                      onClick={shareInviteLink}
                      className="px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
                    >
                      <Share className="w-4 h-4" />
                      <span>Share</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Invite Settings */}
          <div>
            <h3 className="font-medium text-gray-900 mb-3 flex items-center space-x-2">
              <Shield className="w-4 h-4" />
              <span>Invite Settings</span>
            </h3>
            
            <div className="space-y-4">
              {/* Require Approval */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">Require admin approval</p>
                  <p className="text-sm text-gray-500">New members need approval to join</p>
                </div>
                <button
                  onClick={() => setInviteSettings(prev => ({ 
                    ...prev, 
                    requireApproval: !prev.requireApproval 
                  }))}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    inviteSettings.requireApproval ? 'bg-blue-500' : 'bg-gray-300'
                  }`}
                >
                  <span 
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      inviteSettings.requireApproval ? 'translate-x-6' : 'translate-x-1'
                    }`} 
                  />
                </button>
              </div>

              {/* Expiration */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Link expires in
                </label>
                <select
                  value={inviteSettings.expiresIn}
                  onChange={(e) => setInviteSettings(prev => ({ 
                    ...prev, 
                    expiresIn: e.target.value 
                  }))}
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option value="0">Never</option>
                  <option value="1">1 day</option>
                  <option value="7">1 week</option>
                  <option value="30">1 month</option>
                  <option value="90">3 months</option>
                </select>
              </div>

              {/* Max Uses */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Maximum uses
                </label>
                <select
                  value={inviteSettings.maxUses}
                  onChange={(e) => setInviteSettings(prev => ({ 
                    ...prev, 
                    maxUses: e.target.value 
                  }))}
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option value="0">Unlimited</option>
                  <option value="1">1 use</option>
                  <option value="5">5 uses</option>
                  <option value="10">10 uses</option>
                  <option value="25">25 uses</option>
                  <option value="50">50 uses</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end space-x-3 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            Close
          </button>
          <button
            onClick={() => {
              updateInviteSettings();
              onClose();
            }}
            className="px-4 py-2 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-lg hover:shadow-lg transition-all"
          >
            Save Settings
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default GroupInviteManager;
