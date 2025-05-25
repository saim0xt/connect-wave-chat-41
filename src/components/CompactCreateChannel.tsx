
import React, { useState } from 'react';
import { Radio, Camera, Globe, Lock } from 'lucide-react';

const CompactCreateChannel: React.FC = () => {
  const [channelName, setChannelName] = useState('');
  const [channelDescription, setChannelDescription] = useState('');
  const [isPrivate, setIsPrivate] = useState(false);

  const handleCreateChannel = () => {
    console.log('Creating channel:', {
      channelName,
      channelDescription,
      isPrivate
    });
    // TODO: Implement channel creation logic
  };

  return (
    <div className="p-4 space-y-4">
      {/* Info Banner */}
      <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
        <div className="flex items-center space-x-2">
          <Radio className="w-4 h-4 text-orange-600" />
          <p className="text-sm text-orange-700">
            Channels allow you to broadcast messages to a large audience.
          </p>
        </div>
      </div>

      {/* Channel Photo */}
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-orange-400 to-red-500 rounded-full mb-2">
          <Camera className="w-8 h-8 text-white" />
        </div>
        <button className="text-sm text-blue-600 font-medium">Add Channel Photo</button>
      </div>

      {/* Channel Name */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Channel Name</label>
        <input
          type="text"
          value={channelName}
          onChange={(e) => setChannelName(e.target.value)}
          placeholder="Enter channel name..."
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
        />
      </div>

      {/* Channel Description */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Description (Optional)</label>
        <textarea
          value={channelDescription}
          onChange={(e) => setChannelDescription(e.target.value)}
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none"
          placeholder="Describe what your channel is about..."
        />
      </div>

      {/* Privacy Settings */}
      <div className="space-y-3">
        <label className="block text-sm font-medium text-gray-700">Privacy</label>
        
        <div className="space-y-2">
          <label className="flex items-center space-x-3 cursor-pointer">
            <input
              type="radio"
              name="privacy"
              checked={!isPrivate}
              onChange={() => setIsPrivate(false)}
              className="text-orange-500 focus:ring-orange-500"
            />
            <div className="flex items-center space-x-2">
              <Globe className="w-4 h-4 text-gray-600" />
              <div>
                <p className="text-sm font-medium text-gray-900">Public</p>
                <p className="text-xs text-gray-600">Anyone can find and join this channel</p>
              </div>
            </div>
          </label>
          
          <label className="flex items-center space-x-3 cursor-pointer">
            <input
              type="radio"
              name="privacy"
              checked={isPrivate}
              onChange={() => setIsPrivate(true)}
              className="text-orange-500 focus:ring-orange-500"
            />
            <div className="flex items-center space-x-2">
              <Lock className="w-4 h-4 text-gray-600" />
              <div>
                <p className="text-sm font-medium text-gray-900">Private</p>
                <p className="text-xs text-gray-600">Only invited members can join</p>
              </div>
            </div>
          </label>
        </div>
      </div>

      {/* Create Button */}
      <button
        onClick={handleCreateChannel}
        disabled={!channelName.trim()}
        className="w-full py-3 bg-orange-500 text-white rounded-lg font-medium disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-orange-600 transition-colors"
      >
        Create Channel
      </button>
    </div>
  );
};

export default CompactCreateChannel;
