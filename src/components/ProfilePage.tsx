
import React, { useState } from 'react';
import { ArrowLeft, Camera, Edit3, Save, X, User, Phone, Mail, Calendar, MapPin, Heart, Shield, Lock } from 'lucide-react';

interface ProfilePageProps {
  onBack: () => void;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ onBack }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: 'John Doe',
    about: 'Hey there! I am using ConnectWave.',
    phone: '+1 (555) 123-4567',
    email: 'john.doe@example.com',
    joinDate: 'January 2024',
    location: 'New York, USA'
  });
  const [editedProfile, setEditedProfile] = useState(profile);

  const handleSave = () => {
    setProfile(editedProfile);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedProfile(profile);
    setIsEditing(false);
  };

  return (
    <div className="h-full bg-white overflow-y-auto animate-fade-in">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-500 via-blue-500 to-indigo-600 text-white p-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-blue-600/20 animate-pulse"></div>
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-4">
            <button 
              onClick={onBack}
              className="flex items-center text-white/90 hover:text-white transition-all duration-300 hover:scale-105 group"
            >
              <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform duration-300" />
              <span className="font-medium">Back</span>
            </button>
            {!isEditing ? (
              <button
                onClick={() => setIsEditing(true)}
                className="flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-xl hover:bg-white/30 transition-all duration-300 hover:scale-105"
              >
                <Edit3 className="w-4 h-4" />
                <span>Edit</span>
              </button>
            ) : (
              <div className="flex space-x-2">
                <button
                  onClick={handleCancel}
                  className="flex items-center space-x-2 bg-red-500/80 backdrop-blur-sm px-4 py-2 rounded-xl hover:bg-red-500 transition-all duration-300 hover:scale-105"
                >
                  <X className="w-4 h-4" />
                  <span>Cancel</span>
                </button>
                <button
                  onClick={handleSave}
                  className="flex items-center space-x-2 bg-green-500/80 backdrop-blur-sm px-4 py-2 rounded-xl hover:bg-green-500 transition-all duration-300 hover:scale-105"
                >
                  <Save className="w-4 h-4" />
                  <span>Save</span>
                </button>
              </div>
            )}
          </div>
          <h1 className="text-3xl font-bold">Profile</h1>
          <p className="text-white/90 text-lg">Manage your personal information</p>
        </div>
        <div className="absolute -right-20 -top-20 w-40 h-40 bg-white/10 rounded-full animate-pulse"></div>
        <div className="absolute -left-10 -bottom-10 w-32 h-32 bg-white/5 rounded-full animate-pulse delay-300"></div>
      </div>

      {/* Profile Content */}
      <div className="p-6 space-y-8">
        {/* Profile Picture Section */}
        <div className="text-center animate-scale-in">
          <div className="relative inline-block">
            <div className="w-32 h-32 bg-gradient-to-br from-purple-500 via-blue-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-2xl hover:scale-110 transition-transform duration-300">
              <span className="text-4xl text-white font-bold">
                {profile.name.split(' ').map(n => n[0]).join('')}
              </span>
            </div>
            {isEditing && (
              <button className="absolute bottom-4 right-0 w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white shadow-lg hover:bg-blue-600 transition-all duration-300 hover:scale-110">
                <Camera className="w-5 h-5" />
              </button>
            )}
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">{profile.name}</h2>
          <p className="text-gray-600">{profile.about}</p>
        </div>

        {/* Profile Fields */}
        <div className="space-y-6">
          {/* Name Field */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
                <User className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">Full Name</h3>
            </div>
            {isEditing ? (
              <input
                type="text"
                value={editedProfile.name}
                onChange={(e) => setEditedProfile({ ...editedProfile, name: e.target.value })}
                className="w-full px-4 py-3 bg-white border border-blue-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300"
                placeholder="Enter your full name"
              />
            ) : (
              <p className="text-gray-700 text-lg font-medium">{profile.name}</p>
            )}
          </div>

          {/* About Field */}
          <div className="bg-gradient-to-r from-purple-50 to-violet-50 rounded-2xl p-6 border border-purple-100 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-violet-600 rounded-xl flex items-center justify-center">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">About</h3>
            </div>
            {isEditing ? (
              <textarea
                value={editedProfile.about}
                onChange={(e) => setEditedProfile({ ...editedProfile, about: e.target.value })}
                className="w-full px-4 py-3 bg-white border border-purple-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-300 resize-none"
                rows={3}
                placeholder="Tell us about yourself"
              />
            ) : (
              <p className="text-gray-700 text-lg">{profile.about}</p>
            )}
          </div>

          {/* Contact Information */}
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-100 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <Phone className="w-6 h-6 text-green-600 mr-2" />
              Contact Information
            </h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-green-600" />
                <div>
                  <p className="text-sm text-gray-500">Phone Number</p>
                  <p className="text-gray-700 font-medium">{profile.phone}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-green-600" />
                <div>
                  <p className="text-sm text-gray-500">Email Address</p>
                  {isEditing ? (
                    <input
                      type="email"
                      value={editedProfile.email}
                      onChange={(e) => setEditedProfile({ ...editedProfile, email: e.target.value })}
                      className="mt-1 px-3 py-2 bg-white border border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  ) : (
                    <p className="text-gray-700 font-medium">{profile.email}</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Additional Information */}
          <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl p-6 border border-orange-100 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <Calendar className="w-6 h-6 text-orange-600 mr-2" />
              Additional Information
            </h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Calendar className="w-5 h-5 text-orange-600" />
                <div>
                  <p className="text-sm text-gray-500">Member Since</p>
                  <p className="text-gray-700 font-medium">{profile.joinDate}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-orange-600" />
                <div>
                  <p className="text-sm text-gray-500">Location</p>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editedProfile.location}
                      onChange={(e) => setEditedProfile({ ...editedProfile, location: e.target.value })}
                      className="mt-1 px-3 py-2 bg-white border border-orange-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                  ) : (
                    <p className="text-gray-700 font-medium">{profile.location}</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
