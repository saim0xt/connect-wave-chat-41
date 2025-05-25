
import React, { useState } from 'react';
import { User, Save, X } from 'lucide-react';
import { ScrollArea } from './ui/scroll-area';

const CompactEditProfile: React.FC = () => {
  const [profile, setProfile] = useState({
    name: 'John Doe',
    about: 'Available',
    phone: '+1 (555) 123-4567'
  });

  const handleSave = () => {
    console.log('Saving profile:', profile);
    // TODO: Implement profile save logic
  };

  return (
    <ScrollArea className="h-full">
      <div className="p-4 space-y-4">
        {/* Profile Picture */}
        <div className="text-center sticky top-0 bg-white/95 backdrop-blur-sm py-2 z-10">
          <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-3">
            <User className="w-8 h-8 text-white" />
          </div>
          <button className="text-sm text-blue-600 font-medium">Change Photo</button>
        </div>

        {/* Name Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
          <input
            type="text"
            value={profile.name}
            onChange={(e) => setProfile({ ...profile, name: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* About Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">About</label>
          <textarea
            value={profile.about}
            onChange={(e) => setProfile({ ...profile, about: e.target.value })}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          />
        </div>

        {/* Phone Field */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
          <input
            type="tel"
            value={profile.phone}
            onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            readOnly
          />
        </div>

        {/* Save Button */}
        <button
          onClick={handleSave}
          className="w-full py-3 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition-colors flex items-center justify-center space-x-2 sticky bottom-0 bg-white/95 backdrop-blur-sm"
        >
          <Save className="w-4 h-4" />
          <span>Save Changes</span>
        </button>
      </div>
    </ScrollArea>
  );
};

export default CompactEditProfile;
