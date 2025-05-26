
import React, { useState } from 'react';
import { Download, Heart, Smile, Star, X } from 'lucide-react';

interface StickerPickerProps {
  onSelectSticker: (stickerUrl: string) => void;
  onClose: () => void;
}

interface StickerPack {
  id: string;
  name: string;
  preview: string;
  stickers: string[];
  isDownloaded: boolean;
  isPremium: boolean;
}

const StickerPicker: React.FC<StickerPickerProps> = ({ onSelectSticker, onClose }) => {
  const [selectedPack, setSelectedPack] = useState<string>('emotions');
  const [downloadedPacks, setDownloadedPacks] = useState<string[]>(['emotions', 'animals']);

  const stickerPacks: StickerPack[] = [
    {
      id: 'emotions',
      name: 'Emotions',
      preview: '😀',
      stickers: ['😀', '😃', '😄', '😁', '😆', '😅', '😂', '🤣', '🥲', '😊', '😇', '🙂', '🙃', '😉', '😌', '😍', '🥰', '😘'],
      isDownloaded: true,
      isPremium: false
    },
    {
      id: 'animals',
      name: 'Animals',
      preview: '🐶',
      stickers: ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐻‍❄️', '🐨', '🐯', '🦁', '🐮', '🐷', '🐸', '🐵', '🙈', '🙉'],
      isDownloaded: true,
      isPremium: false
    },
    {
      id: 'premium1',
      name: 'Premium Pack 1',
      preview: '✨',
      stickers: ['✨', '🌟', '💫', '⭐', '🌠', '🎭', '🎨', '🎪', '🎢', '🎡', '🎠', '🎯', '🎲', '🎮', '🕹️', '🎰', '🃏', '🀄'],
      isDownloaded: false,
      isPremium: true
    },
    {
      id: 'hearts',
      name: 'Hearts',
      preview: '❤️',
      stickers: ['❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍', '🤎', '💔', '❣️', '💕', '💞', '💓', '💗', '💖', '💘', '💝'],
      isDownloaded: false,
      isPremium: false
    }
  ];

  const handleDownloadPack = (packId: string) => {
    console.log(`Downloading sticker pack: ${packId}`);
    setDownloadedPacks(prev => [...prev, packId]);
  };

  const currentPack = stickerPacks.find(pack => pack.id === selectedPack);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-end justify-center z-50">
      <div className="bg-white rounded-t-2xl w-full max-w-lg h-96 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="text-lg font-semibold">Stickers</h3>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Sticker Packs */}
        <div className="flex space-x-2 p-4 border-b overflow-x-auto">
          {stickerPacks.map((pack) => (
            <button
              key={pack.id}
              onClick={() => setSelectedPack(pack.id)}
              className={`flex-shrink-0 w-16 h-16 rounded-lg border-2 transition-colors relative ${
                selectedPack === pack.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="w-full h-full flex items-center justify-center text-2xl">
                {pack.preview}
              </div>
              {pack.isPremium && (
                <Star className="absolute -top-1 -right-1 w-4 h-4 text-yellow-500" />
              )}
              {!downloadedPacks.includes(pack.id) && (
                <div className="absolute inset-0 bg-black bg-opacity-50 rounded-lg flex items-center justify-center">
                  <Download className="w-4 h-4 text-white" />
                </div>
              )}
            </button>
          ))}
        </div>

        {/* Pack Name and Download */}
        {currentPack && (
          <div className="flex items-center justify-between px-4 py-2 bg-gray-50">
            <span className="font-medium">{currentPack.name}</span>
            {!downloadedPacks.includes(currentPack.id) && (
              <button
                onClick={() => handleDownloadPack(currentPack.id)}
                className="px-3 py-1 bg-blue-500 text-white text-sm rounded-lg hover:bg-blue-600 transition-colors flex items-center space-x-1"
              >
                <Download className="w-3 h-3" />
                <span>{currentPack.isPremium ? 'Buy' : 'Free'}</span>
              </button>
            )}
          </div>
        )}

        {/* Stickers Grid */}
        <div className="flex-1 overflow-y-auto p-4">
          {currentPack && downloadedPacks.includes(currentPack.id) ? (
            <div className="grid grid-cols-6 gap-2">
              {currentPack.stickers.map((sticker, index) => (
                <button
                  key={index}
                  onClick={() => onSelectSticker(sticker)}
                  className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center text-2xl hover:bg-gray-200 transition-colors"
                >
                  {sticker}
                </button>
              ))}
            </div>
          ) : (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <Download className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-500">Download this pack to use stickers</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StickerPicker;
