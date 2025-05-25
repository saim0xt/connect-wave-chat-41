
import React, { useState } from 'react';
import { QrCode, Link, Copy, Share, Shield } from 'lucide-react';
import { ScrollArea } from './ui/scroll-area';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';

interface CompactGroupInviteManagerProps {
  isOpen: boolean;
  onClose: () => void;
  groupName: string;
  groupId: string;
}

const CompactGroupInviteManager: React.FC<CompactGroupInviteManagerProps> = ({
  isOpen,
  onClose,
  groupName,
  groupId
}) => {
  const [showQR, setShowQR] = useState(false);
  const [inviteSettings, setInviteSettings] = useState({
    requireApproval: false,
    expiresIn: '7',
    maxUses: '0'
  });
  const [inviteLink] = useState(`https://connectwave.app/invite/${groupId}?token=abc123def456`);

  const generateQRCode = () => {
    return Array.from({ length: 17 }, (_, i) => 
      Array.from({ length: 17 }, (_, j) => Math.random() > 0.5)
    );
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

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="w-[95vw] max-w-md max-h-[90vh] mx-auto my-auto overflow-hidden">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2 text-base">
            <QrCode className="w-4 h-4 text-green-600" />
            <span>Invite to Group</span>
          </DialogTitle>
          <p className="text-xs text-gray-500">Share {groupName}</p>
        </DialogHeader>

        <ScrollArea className="max-h-[60vh] mt-2">
          <div className="space-y-4 pr-2">
            {/* Invite Link */}
            <div className="bg-gray-50 rounded-lg p-3 border">
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={inviteLink}
                  readOnly
                  className="flex-1 bg-transparent text-xs text-gray-700 focus:outline-none min-w-0"
                />
                <div className="flex space-x-1 flex-shrink-0">
                  <button
                    onClick={copyInviteLink}
                    className="p-1.5 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                  <button
                    onClick={shareInviteLink}
                    className="p-1.5 text-green-600 hover:bg-green-50 rounded transition-colors"
                  >
                    <Share className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* QR Code */}
            {!showQR ? (
              <button
                onClick={() => setShowQR(true)}
                className="w-full p-3 border-2 border-dashed border-gray-300 rounded-lg hover:border-green-500 hover:bg-green-50 transition-colors flex items-center justify-center space-x-2"
              >
                <QrCode className="w-4 h-4 text-green-600" />
                <span className="text-sm font-medium text-green-600">Generate QR Code</span>
              </button>
            ) : (
              <div className="text-center bg-white border rounded-lg p-3">
                <div className="w-28 h-28 mx-auto bg-white border grid grid-cols-17 gap-0">
                  {generateQRCode().map((row, i) => 
                    row.map((cell, j) => (
                      <div 
                        key={`${i}-${j}`} 
                        className={`w-full h-full ${cell ? 'bg-black' : 'bg-white'}`}
                      />
                    ))
                  )}
                </div>
                <div className="mt-2 flex justify-center">
                  <button
                    onClick={shareInviteLink}
                    className="px-3 py-1.5 bg-green-600 text-white rounded text-sm hover:bg-green-700 transition-colors"
                  >
                    Share
                  </button>
                </div>
              </div>
            )}

            {/* Settings */}
            <div className="space-y-3 bg-blue-50 rounded-lg p-3 border border-blue-200">
              <h4 className="font-medium text-gray-900 text-sm flex items-center space-x-2">
                <Shield className="w-4 h-4" />
                <span>Invite Settings</span>
              </h4>
              
              <div className="flex items-center justify-between">
                <div className="flex-1 min-w-0 pr-3">
                  <p className="text-sm font-medium text-gray-900">Require approval</p>
                  <p className="text-xs text-gray-500">Admin approval needed</p>
                </div>
                <button
                  onClick={() => setInviteSettings(prev => ({ 
                    ...prev, 
                    requireApproval: !prev.requireApproval 
                  }))}
                  className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors flex-shrink-0 ${
                    inviteSettings.requireApproval ? 'bg-blue-500' : 'bg-gray-300'
                  }`}
                >
                  <span 
                    className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                      inviteSettings.requireApproval ? 'translate-x-5' : 'translate-x-1'
                    }`} 
                  />
                </button>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Expires in
                </label>
                <select
                  value={inviteSettings.expiresIn}
                  onChange={(e) => setInviteSettings(prev => ({ 
                    ...prev, 
                    expiresIn: e.target.value 
                  }))}
                  className="w-full px-2 py-1.5 border rounded text-xs focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option value="0">Never</option>
                  <option value="1">1 day</option>
                  <option value="7">1 week</option>
                  <option value="30">1 month</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Max uses
                </label>
                <select
                  value={inviteSettings.maxUses}
                  onChange={(e) => setInviteSettings(prev => ({ 
                    ...prev, 
                    maxUses: e.target.value 
                  }))}
                  className="w-full px-2 py-1.5 border rounded text-xs focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option value="0">Unlimited</option>
                  <option value="1">1 use</option>
                  <option value="5">5 uses</option>
                  <option value="10">10 uses</option>
                  <option value="25">25 uses</option>
                </select>
              </div>
            </div>
          </div>
        </ScrollArea>

        <div className="flex flex-col sm:flex-row justify-end gap-2 mt-3 pt-3 border-t">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors text-sm"
          >
            Close
          </button>
          <button
            onClick={() => {
              console.log('Invite settings updated:', inviteSettings);
              onClose();
            }}
            className="w-full sm:w-auto px-3 py-2 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-lg hover:shadow-lg transition-all text-sm"
          >
            Save
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CompactGroupInviteManager;
