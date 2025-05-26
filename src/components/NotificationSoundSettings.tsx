
import React, { useState } from 'react';
import { Volume2, VolumeX, Play, Check, Download, Music } from 'lucide-react';

interface NotificationSoundSettingsProps {
  onSoundChange: (soundId: string) => void;
  currentSound: string;
}

const NotificationSoundSettings: React.FC<NotificationSoundSettingsProps> = ({ 
  onSoundChange, 
  currentSound 
}) => {
  const [selectedSound, setSelectedSound] = useState(currentSound);
  const [isPlaying, setIsPlaying] = useState<string>('');

  const defaultSounds = [
    { id: 'default', name: 'Default', description: 'Standard notification sound' },
    { id: 'gentle', name: 'Gentle Bell', description: 'Soft and pleasant' },
    { id: 'modern', name: 'Modern Chime', description: 'Clean and crisp' },
    { id: 'classic', name: 'Classic Ding', description: 'Traditional notification' },
    { id: 'nature', name: 'Nature Drop', description: 'Relaxing water sound' },
    { id: 'digital', name: 'Digital Beep', description: 'Retro gaming style' }
  ];

  const premiumSounds = [
    { id: 'piano', name: 'Piano Note', description: 'Elegant piano chime', premium: true },
    { id: 'guitar', name: 'Guitar Pluck', description: 'Warm acoustic sound', premium: true },
    { id: 'orchestra', name: 'Orchestra Hit', description: 'Dramatic musical accent', premium: true },
    { id: 'ambient', name: 'Ambient Space', description: 'Ethereal atmospheric sound', premium: true }
  ];

  const customSounds = [
    { id: 'custom1', name: 'My Recording 1', description: 'Custom voice note', custom: true },
    { id: 'custom2', name: 'Favorite Song Clip', description: 'Personal music snippet', custom: true }
  ];

  const playSound = (soundId: string) => {
    setIsPlaying(soundId);
    console.log(`Playing sound: ${soundId}`);
    
    // In a real app, you would play the actual sound file
    // const audio = new Audio(`/sounds/${soundId}.mp3`);
    // audio.play();
    
    setTimeout(() => setIsPlaying(''), 1000);
  };

  const handleSoundChange = (soundId: string) => {
    setSelectedSound(soundId);
    onSoundChange(soundId);
  };

  const SoundItem: React.FC<{ sound: any; category: string }> = ({ sound, category }) => (
    <div
      className={`p-4 rounded-xl border-2 transition-all ${
        selectedSound === sound.id
          ? 'border-blue-500 bg-blue-50'
          : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => playSound(sound.id)}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
              isPlaying === sound.id
                ? 'bg-green-500 text-white'
                : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
            }`}
          >
            {isPlaying === sound.id ? (
              <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
            ) : (
              <Play className="w-4 h-4" />
            )}
          </button>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="font-medium text-gray-900">{sound.name}</h3>
              {sound.premium && (
                <span className="text-xs bg-yellow-500 text-white px-2 py-1 rounded-full">PRO</span>
              )}
              {sound.custom && (
                <span className="text-xs bg-purple-500 text-white px-2 py-1 rounded-full">CUSTOM</span>
              )}
            </div>
            <p className="text-sm text-gray-600">{sound.description}</p>
          </div>
        </div>
        <button
          onClick={() => handleSoundChange(sound.id)}
          className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
            selectedSound === sound.id
              ? 'bg-blue-500 text-white'
              : 'border-2 border-gray-300 hover:border-blue-400'
          }`}
        >
          {selectedSound === sound.id && <Check className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );

  return (
    <div className="p-6 space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Notification Sounds</h2>
        <p className="text-gray-600">Customize notification sounds for different chats</p>
      </div>

      {/* Volume Control */}
      <div className="bg-gray-50 rounded-xl p-4">
        <div className="flex items-center space-x-3 mb-3">
          <Volume2 className="w-5 h-5 text-gray-600" />
          <span className="font-medium text-gray-900">Notification Volume</span>
        </div>
        <div className="flex items-center space-x-3">
          <VolumeX className="w-4 h-4 text-gray-400" />
          <input
            type="range"
            min="0"
            max="100"
            defaultValue="70"
            className="flex-1"
          />
          <Volume2 className="w-4 h-4 text-gray-600" />
        </div>
      </div>

      {/* Default Sounds */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Default Sounds</h3>
        <div className="space-y-3">
          {defaultSounds.map((sound) => (
            <SoundItem key={sound.id} sound={sound} category="default" />
          ))}
        </div>
      </div>

      {/* Premium Sounds */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Premium Sounds</h3>
        <div className="space-y-3">
          {premiumSounds.map((sound) => (
            <SoundItem key={sound.id} sound={sound} category="premium" />
          ))}
        </div>
      </div>

      {/* Custom Sounds */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Custom Sounds</h3>
        <div className="space-y-3">
          {customSounds.map((sound) => (
            <SoundItem key={sound.id} sound={sound} category="custom" />
          ))}
          
          {/* Add Custom Sound */}
          <button className="w-full p-4 border-2 border-dashed border-gray-300 rounded-xl hover:border-blue-400 hover:bg-blue-50 transition-all text-center">
            <div className="flex items-center justify-center space-x-2 text-gray-600">
              <Music className="w-5 h-5" />
              <span>Add Custom Sound</span>
            </div>
            <p className="text-sm text-gray-500 mt-1">Record or upload your own notification sound</p>
          </button>
        </div>
      </div>

      {/* Download More */}
      <button className="w-full py-4 bg-gradient-to-r from-green-500 to-blue-600 text-white rounded-xl font-semibold hover:from-green-600 hover:to-blue-700 transition-all hover:scale-105 flex items-center justify-center space-x-2">
        <Download className="w-5 h-5" />
        <span>Download More Sounds</span>
      </button>
    </div>
  );
};

export default NotificationSoundSettings;
