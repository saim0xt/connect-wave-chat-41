
import React, { useState } from 'react';
import { Camera, Edit, QrCode, Share } from 'lucide-react';

const ProfilePanel = () => {
  const [profile, setProfile] = useState({
    name: 'John Doe',
    about: 'Available',
    phone: '+1 234 567 8900',
    avatar: '/placeholder.svg'
  });

  return (
    <div className="h-full bg-white overflow-y-auto">
      {/* Profile Header */}
      <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-6">
        <div className="flex flex-col items-center space-y-4">
          <div className="relative">
            <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center">
              <span className="text-2xl font-bold">
                {profile.name.split(' ').map(n => n[0]).join('')}
              </span>
            </div>
            <button className="absolute bottom-0 right-0 w-8 h-8 bg-white text-blue-500 rounded-full flex items-center justify-center shadow-lg">
              <Camera className="w-4 h-4" />
            </button>
          </div>
          
          <div className="text-center">
            <h2 className="text-xl font-semibold">{profile.name}</h2>
            <p className="text-white/80">{profile.phone}</p>
          </div>
        </div>
      </div>

      {/* Profile Info */}
      <div className="p-4 space-y-6">
        {/* Name Section */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-600">Name</label>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-gray-900">{profile.name}</span>
            <Edit className="w-5 h-5 text-gray-400" />
          </div>
        </div>

        {/* About Section */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-600">About</label>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-gray-900">{profile.about}</span>
            <Edit className="w-5 h-5 text-gray-400" />
          </div>
        </div>

        {/* Phone Section */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-600">Phone</label>
          <div className="p-3 bg-gray-50 rounded-lg">
            <span className="text-gray-900">{profile.phone}</span>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-3">
          <button className="w-full flex items-center space-x-3 p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg hover:shadow-md transition-all duration-200">
            <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
              <QrCode className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1 text-left">
              <h3 className="font-medium text-gray-900">QR Code</h3>
              <p className="text-sm text-gray-600">Share your contact info</p>
            </div>
          </button>

          <button className="w-full flex items-center space-x-3 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg hover:shadow-md transition-all duration-200">
            <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center">
              <Share className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1 text-left">
              <h3 className="font-medium text-gray-900">Share Profile</h3>
              <p className="text-sm text-gray-600">Send your profile to others</p>
            </div>
          </button>
        </div>

        {/* Stats */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4">
          <h3 className="font-medium text-gray-900 mb-3">Activity</h3>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-2xl font-bold text-blue-600">127</p>
              <p className="text-sm text-gray-600">Messages</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-green-600">23</p>
              <p className="text-sm text-gray-600">Calls</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-purple-600">8</p>
              <p className="text-sm text-gray-600">Groups</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePanel;
