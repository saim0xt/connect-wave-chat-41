
import React, { useState } from 'react';
import { Share, Copy, MessageSquare, Mail, UserPlus } from 'lucide-react';

const CompactInviteFriends: React.FC = () => {
  const [inviteMessage, setInviteMessage] = useState(
    "Hey! I'm using ConnectWave for messaging. It's amazing! Download it here: https://connectwave.app"
  );
  const [copied, setCopied] = useState(false);

  const shareOptions = [
    {
      id: 'sms',
      icon: MessageSquare,
      title: 'SMS',
      description: 'Send via text message',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      id: 'email',
      icon: Mail,
      title: 'Email',
      description: 'Send via email',
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      id: 'copy',
      icon: Copy,
      title: 'Copy Link',
      description: 'Copy invitation link',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      id: 'other',
      icon: Share,
      title: 'Other',
      description: 'More sharing options',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    }
  ];

  const handleShare = (option: string) => {
    console.log(`Sharing via: ${option}`);
    
    if (option === 'copy') {
      navigator.clipboard.writeText('https://connectwave.app');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
    // TODO: Implement other sharing methods
  };

  return (
    <div className="p-4 space-y-4">
      {/* Info Banner */}
      <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
        <div className="flex items-center space-x-2">
          <UserPlus className="w-4 h-4 text-purple-600" />
          <p className="text-sm text-purple-700">
            Invite your friends to join ConnectWave and start chatting!
          </p>
        </div>
      </div>

      {/* Invitation Message */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Invitation Message</label>
        <textarea
          value={inviteMessage}
          onChange={(e) => setInviteMessage(e.target.value)}
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
          placeholder="Customize your invitation message..."
        />
      </div>

      {/* Share Options */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">Share via</label>
        <div className="grid grid-cols-2 gap-3">
          {shareOptions.map((option) => {
            const IconComponent = option.icon;
            return (
              <button
                key={option.id}
                onClick={() => handleShare(option.id)}
                className="flex flex-col items-center space-y-2 p-4 bg-white hover:bg-gray-50 rounded-xl border border-gray-100 transition-all duration-200 hover:shadow-sm"
              >
                <div className={`w-10 h-10 ${option.bgColor} rounded-full flex items-center justify-center`}>
                  <IconComponent className={`w-5 h-5 ${option.color}`} />
                </div>
                <div className="text-center">
                  <h4 className="font-medium text-gray-900 text-xs">{option.title}</h4>
                  <p className="text-xs text-gray-500 mt-0.5">{option.description}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Copy Feedback */}
      {copied && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-3">
          <p className="text-sm text-green-700 text-center">Link copied to clipboard!</p>
        </div>
      )}

      {/* App Link */}
      <div className="bg-gray-50 rounded-lg p-3">
        <p className="text-xs text-gray-600 text-center">
          App Link: <span className="font-mono">https://connectwave.app</span>
        </p>
      </div>
    </div>
  );
};

export default CompactInviteFriends;
