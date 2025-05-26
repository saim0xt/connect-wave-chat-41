
import React, { useState, useEffect } from 'react';
import { Search, Smile, TrendingUp, Heart, X } from 'lucide-react';

interface GifPickerProps {
  onSelectGif: (gifUrl: string) => void;
  onClose: () => void;
}

interface GifItem {
  id: string;
  url: string;
  title: string;
  preview: string;
}

const GifPicker: React.FC<GifPickerProps> = ({ onSelectGif, onClose }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [gifs, setGifs] = useState<GifItem[]>([]);
  const [activeCategory, setActiveCategory] = useState('trending');
  const [loading, setLoading] = useState(false);

  // Mock GIF data - in a real app, you'd use GIPHY API or similar
  const mockGifs: Record<string, GifItem[]> = {
    trending: [
      { id: '1', url: 'https://media.giphy.com/media/3o7TKF1fSIs1R19B8k/giphy.gif', title: 'Excited', preview: 'https://media.giphy.com/media/3o7TKF1fSIs1R19B8k/100.gif' },
      { id: '2', url: 'https://media.giphy.com/media/l3q2K5jinAlChoCLS/giphy.gif', title: 'Dancing', preview: 'https://media.giphy.com/media/l3q2K5jinAlChoCLS/100.gif' },
      { id: '3', url: 'https://media.giphy.com/media/26u4lOMA8JKSnL9Uk/giphy.gif', title: 'Applause', preview: 'https://media.giphy.com/media/26u4lOMA8JKSnL9Uk/100.gif' },
      { id: '4', url: 'https://media.giphy.com/media/3o6Zt4HU9uwXmXSAuI/giphy.gif', title: 'Laughing', preview: 'https://media.giphy.com/media/3o6Zt4HU9uwXmXSAuI/100.gif' },
    ],
    reactions: [
      { id: '5', url: 'https://media.giphy.com/media/l3q2uvcxdk1pDLzGM/giphy.gif', title: 'Thumbs Up', preview: 'https://media.giphy.com/media/l3q2uvcxdk1pDLzGM/100.gif' },
      { id: '6', url: 'https://media.giphy.com/media/3o7TKnO6Wve6502iJ2/giphy.gif', title: 'Mind Blown', preview: 'https://media.giphy.com/media/3o7TKnO6Wve6502iJ2/100.gif' },
      { id: '7', url: 'https://media.giphy.com/media/l0MYt5jPR6QX5pnqM/giphy.gif', title: 'Heart Eyes', preview: 'https://media.giphy.com/media/l0MYt5jPR6QX5pnqM/100.gif' },
      { id: '8', url: 'https://media.giphy.com/media/3o6ZtaO9BZHcOjmErm/giphy.gif', title: 'Surprised', preview: 'https://media.giphy.com/media/3o6ZtaO9BZHcOjmErm/100.gif' },
    ]
  };

  const categories = [
    { id: 'trending', label: 'Trending', icon: TrendingUp },
    { id: 'reactions', label: 'Reactions', icon: Smile },
    { id: 'love', label: 'Love', icon: Heart },
  ];

  useEffect(() => {
    loadGifs();
  }, [activeCategory, searchTerm]);

  const loadGifs = async () => {
    setLoading(true);
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    if (searchTerm) {
      // In a real app, search GIFs based on searchTerm
      setGifs(mockGifs.trending.filter(gif => 
        gif.title.toLowerCase().includes(searchTerm.toLowerCase())
      ));
    } else {
      setGifs(mockGifs[activeCategory] || mockGifs.trending);
    }
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-end justify-center z-50">
      <div className="bg-white rounded-t-2xl w-full max-w-lg h-96 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="text-lg font-semibold">Choose a GIF</h3>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search */}
        <div className="p-4 border-b">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search GIFs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="flex space-x-1 p-2 border-b">
          {categories.map((category) => {
            const IconComponent = category.icon;
            return (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeCategory === category.id
                    ? 'bg-blue-100 text-blue-600'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <IconComponent className="w-4 h-4" />
                <span>{category.label}</span>
              </button>
            );
          })}
        </div>

        {/* GIF Grid */}
        <div className="flex-1 overflow-y-auto p-4">
          {loading ? (
            <div className="grid grid-cols-2 gap-2">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="aspect-square bg-gray-200 rounded-lg animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              {gifs.map((gif) => (
                <button
                  key={gif.id}
                  onClick={() => onSelectGif(gif.url)}
                  className="aspect-square bg-gray-100 rounded-lg overflow-hidden hover:scale-105 transition-transform"
                >
                  <img
                    src={gif.preview}
                    alt={gif.title}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GifPicker;
