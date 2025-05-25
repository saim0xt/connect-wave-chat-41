
import React, { useState } from 'react';
import { Camera, Upload, Image, Trash2, User } from 'lucide-react';

const CompactChangePhoto: React.FC = () => {
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedPhoto(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemovePhoto = () => {
    setSelectedPhoto(null);
    console.log('Removing profile photo');
    // TODO: Implement photo removal logic
  };

  const handleSavePhoto = () => {
    console.log('Saving profile photo:', selectedPhoto);
    // TODO: Implement photo save logic
  };

  const photoOptions = [
    {
      id: 'camera',
      title: 'Take Photo',
      description: 'Use camera to take a new photo',
      icon: Camera,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      id: 'gallery',
      title: 'Choose from Gallery',
      description: 'Select from your photo library',
      icon: Image,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      id: 'upload',
      title: 'Upload File',
      description: 'Upload from your device',
      icon: Upload,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    }
  ];

  return (
    <div className="p-4 space-y-6">
      {/* Current Photo Preview */}
      <div className="text-center">
        <div className="relative inline-block">
          {selectedPhoto ? (
            <img
              src={selectedPhoto}
              alt="Profile preview"
              className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg"
            />
          ) : (
            <div className="w-24 h-24 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center border-4 border-white shadow-lg">
              <User className="w-10 h-10 text-white" />
            </div>
          )}
          {selectedPhoto && (
            <button
              onClick={handleRemovePhoto}
              className="absolute -top-2 -right-2 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
        <h3 className="mt-4 text-lg font-semibold text-gray-900">Profile Photo</h3>
        <p className="text-sm text-gray-600">Choose how you'd like to update your photo</p>
      </div>

      {/* Photo Options */}
      <div className="space-y-3">
        {photoOptions.map((option) => {
          const IconComponent = option.icon;
          const isUpload = option.id === 'upload';
          
          return (
            <label
              key={option.id}
              className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
            >
              {isUpload && (
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              )}
              <div className={`w-10 h-10 ${option.bgColor} rounded-full flex items-center justify-center`}>
                <IconComponent className={`w-5 h-5 ${option.color}`} />
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-gray-900 text-sm">{option.title}</h4>
                <p className="text-xs text-gray-600">{option.description}</p>
              </div>
            </label>
          );
        })}
      </div>

      {/* Photo Guidelines */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="font-medium text-blue-900 text-sm mb-2">Photo Guidelines</h4>
        <ul className="text-xs text-blue-700 space-y-1">
          <li>• Use a clear, high-quality image</li>
          <li>• Square photos work best (1:1 aspect ratio)</li>
          <li>• Maximum file size: 5MB</li>
          <li>• Supported formats: JPG, PNG, GIF</li>
        </ul>
      </div>

      {/* Save Button */}
      {selectedPhoto && (
        <div className="pb-4">
          <button
            onClick={handleSavePhoto}
            className="w-full py-3 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition-colors"
          >
            Save Photo
          </button>
        </div>
      )}

      {/* Additional content to test scrolling */}
      <div className="space-y-4">
        <div className="bg-gray-50 p-4 rounded-lg">
          <h4 className="font-medium text-gray-900 mb-2">Recent Photos</h4>
          <p className="text-sm text-gray-600">View your recently uploaded photos</p>
        </div>
        <div className="bg-gray-50 p-4 rounded-lg">
          <h4 className="font-medium text-gray-900 mb-2">Photo History</h4>
          <p className="text-sm text-gray-600">See all your previous profile photos</p>
        </div>
      </div>
    </div>
  );
};

export default CompactChangePhoto;
