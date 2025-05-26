
import React, { useState } from 'react';
import { ArrowLeft, Image, Download, Check, Camera, Palette } from 'lucide-react';
import ThemeCustomizer from './ThemeCustomizer';
import FontSizeSettings from './FontSizeSettings';
import NotificationSoundSettings from './NotificationSoundSettings';

interface WallpaperPageProps {
  onBack: () => void;
}

const WallpaperPage: React.FC<WallpaperPageProps> = ({ onBack }) => {
  const [selectedWallpaper, setSelectedWallpaper] = useState('default');
  const [activeTab, setActiveTab] = useState('wallpapers');
  const [currentTheme, setCurrentTheme] = useState('light');
  const [currentFontSize, setCurrentFontSize] = useState('medium');
  const [currentSound, setCurrentSound] = useState('default');

  const wallpapers = [
    { id: 'default', name: 'Default', color: 'from-gray-100 to-gray-200', preview: 'Linear Gray' },
    { id: 'ocean', name: 'Ocean', color: 'from-blue-400 to-blue-600', preview: 'Ocean Blue' },
    { id: 'sunset', name: 'Sunset', color: 'from-orange-400 to-red-500', preview: 'Warm Sunset' },
    { id: 'forest', name: 'Forest', color: 'from-green-400 to-green-600', preview: 'Deep Forest' },
    { id: 'purple', name: 'Purple', color: 'from-purple-400 to-purple-600', preview: 'Royal Purple' },
    { id: 'mint', name: 'Mint', color: 'from-emerald-300 to-teal-400', preview: 'Fresh Mint' },
    { id: 'rose', name: 'Rose', color: 'from-pink-300 to-rose-400', preview: 'Soft Rose' },
    { id: 'dark', name: 'Dark', color: 'from-gray-800 to-gray-900', preview: 'Dark Mode' }
  ];

  const tabs = [
    { id: 'wallpapers', label: 'Wallpapers', icon: Image },
    { id: 'themes', label: 'Themes', icon: Palette },
    { id: 'font', label: 'Font Size', icon: Palette },
    { id: 'sounds', label: 'Sounds', icon: Palette }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'themes':
        return (
          <ThemeCustomizer
            onThemeChange={setCurrentTheme}
            currentTheme={currentTheme}
          />
        );
      
      case 'font':
        return (
          <FontSizeSettings
            onFontSizeChange={setCurrentFontSize}
            currentSize={currentFontSize}
          />
        );
      
      case 'sounds':
        return (
          <NotificationSoundSettings
            onSoundChange={setCurrentSound}
            currentSound={currentSound}
          />
        );
      
      default:
        return (
          <div className="p-6 space-y-6">
            {/* Preview */}
            <div className="bg-white rounded-2xl p-6 shadow-lg animate-fade-in">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <Palette className="w-6 h-6 text-purple-600 mr-2" />
                Preview
              </h2>
              <div className={`h-48 rounded-xl bg-gradient-to-br ${wallpapers.find(w => w.id === selectedWallpaper)?.color} flex items-center justify-center relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/5"></div>
                <div className="relative z-10 bg-white/90 backdrop-blur-sm rounded-lg p-4 shadow-lg">
                  <p className="text-gray-800 font-medium">Sample message bubble</p>
                  <p className="text-sm text-gray-600">This is how your messages will look</p>
                </div>
              </div>
            </div>

            {/* Wallpaper Options */}
            <div className="bg-white rounded-2xl p-6 shadow-lg animate-fade-in">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Choose Wallpaper</h2>
              <div className="grid grid-cols-2 gap-4">
                {wallpapers.map((wallpaper) => (
                  <button
                    key={wallpaper.id}
                    onClick={() => setSelectedWallpaper(wallpaper.id)}
                    className={`relative p-4 rounded-xl transition-all duration-300 hover:scale-105 ${
                      selectedWallpaper === wallpaper.id 
                        ? 'ring-4 ring-purple-500 shadow-xl' 
                        : 'shadow-md hover:shadow-lg'
                    }`}
                  >
                    <div className={`h-24 rounded-lg bg-gradient-to-br ${wallpaper.color} mb-3 relative overflow-hidden`}>
                      <div className="absolute inset-0 bg-black/5"></div>
                      {selectedWallpaper === wallpaper.id && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg">
                            <Check className="w-5 h-5 text-purple-600" />
                          </div>
                        </div>
                      )}
                    </div>
                    <p className="font-semibold text-gray-900">{wallpaper.name}</p>
                    <p className="text-sm text-gray-600">{wallpaper.preview}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Options */}
            <div className="bg-white rounded-2xl p-6 shadow-lg animate-fade-in">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Custom Options</h2>
              <div className="space-y-4">
                <button className="w-full bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200 text-blue-700 px-6 py-4 rounded-xl font-semibold hover:bg-blue-50 hover:border-blue-300 transition-all duration-300 hover:scale-105 shadow-md flex items-center justify-center space-x-2">
                  <Camera className="w-5 h-5" />
                  <span>Upload from Gallery</span>
                </button>
                <button className="w-full bg-gradient-to-r from-green-50 to-teal-50 border-2 border-green-200 text-green-700 px-6 py-4 rounded-xl font-semibold hover:bg-green-50 hover:border-green-300 transition-all duration-300 hover:scale-105 shadow-md flex items-center justify-center space-x-2">
                  <Download className="w-5 h-5" />
                  <span>Download More</span>
                </button>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="h-full bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 overflow-y-auto animate-fade-in">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-500 via-blue-500 to-indigo-600 text-white p-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-blue-600/20 animate-pulse"></div>
        <div className="relative z-10">
          <button 
            onClick={onBack}
            className="flex items-center text-white/90 hover:text-white mb-4 transition-all duration-300 hover:scale-105 group"
          >
            <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform duration-300" />
            <span className="font-medium">Back to Settings</span>
          </button>
          <div className="animate-fade-in">
            <h1 className="text-3xl font-bold mb-2 flex items-center">
              <Image className="w-8 h-8 mr-3" />
              Personalization
            </h1>
            <p className="text-white/90 text-lg">Customize your app experience</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="flex overflow-x-auto">
          {tabs.map((tab) => {
            const IconComponent = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-6 py-4 text-sm font-medium whitespace-nowrap transition-colors ${
                  activeTab === tab.id
                    ? 'text-purple-600 border-b-2 border-purple-600 bg-purple-50'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >
                <IconComponent className="w-5 h-5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      {renderTabContent()}
    </div>
  );
};

export default WallpaperPage;
