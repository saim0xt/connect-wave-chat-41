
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
    <div className="p-3 space-y-4">
      {/* Current Photo Preview */}
      <div className="text-center">
        <div className="relative inline-block">
          {selectedPhoto ? (
            <img
              src={selectedPhoto}
              alt="Profile preview"
              className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-lg"
            />
          ) : (
            <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center border-4 border-white shadow-lg">
              <User className="w-8 h-8 text-white" />
            </div>
          )}
          {selectedPhoto && (
            <button
              onClick={handleRemovePhoto}
              className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
            >
              <Trash2 className="w-3 h-3" />
            </button>
          )}
        </div>
        <h3 className="mt-3 text-lg font-semibold text-gray-900">Profile Photo</h3>
        <p className="text-sm text-gray-600">Choose how you'd like to update your photo</p>
      </div>

      {/* Photo Options */}
      <div className="space-y-2">
        {photoOptions.map((option) => {
          const IconComponent = option.icon;
          const isUpload = option.id === 'upload';
          
          return (
            <label
              key={option.id}
              className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
            >
              {isUpload && (
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              )}
              <div className={`w-8 h-8 ${option.bgColor} rounded-full flex items-center justify-center`}>
                <IconComponent className={`w-4 h-4 ${option.color}`} />
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-gray-900 text-sm">{option.title}</h4>
                <p className="text-xs text-gray-600">{option.description}</p>
              </div>
            </label>
          );
        })}
      </div>

      {/* Save Button */}
      {selectedPhoto && (
        <div className="pt-2">
          <button
            onClick={handleSavePhoto}
            className="w-full py-2.5 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition-colors"
          >
            Save Photo
          </button>
        </div>
      )}
    </div>
  );
};

export default CompactChangePhoto;
