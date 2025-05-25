
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Image, File, Link } from 'lucide-react';
import { MediaItem } from '../types/Message';
import MediaPreview from './MediaPreview';

interface MediaGalleryDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

const MediaGalleryDialog: React.FC<MediaGalleryDialogProps> = ({
  isOpen,
  onClose
}) => {
  const [activeTab, setActiveTab] = useState<'media' | 'files' | 'links'>('media');

  // Sample data with proper MediaItem structure
  const mediaItems: MediaItem[] = [
    { 
      id: '1', 
      type: 'image', 
      url: '/placeholder.svg', 
      fileName: 'IMG_001.jpg', 
      fileSize: '2400000',
      timestamp: new Date('2024-01-15'),
      thumbnail: '/placeholder.svg'
    },
    { 
      id: '2', 
      type: 'image', 
      url: '/placeholder.svg', 
      fileName: 'IMG_002.jpg', 
      fileSize: '1800000',
      timestamp: new Date('2024-01-14'),
      thumbnail: '/placeholder.svg'
    },
    { 
      id: '3', 
      type: 'video', 
      url: '/placeholder.mp4', 
      fileName: 'VID_001.mp4', 
      fileSize: '15200000',
      duration: '2:34',
      timestamp: new Date('2024-01-13'),
      thumbnail: '/placeholder.svg'
    },
    { 
      id: '4', 
      type: 'image', 
      url: '/placeholder.svg', 
      fileName: 'IMG_003.jpg', 
      fileSize: '3100000',
      timestamp: new Date('2024-01-12'),
      thumbnail: '/placeholder.svg'
    },
  ];

  const fileItems: MediaItem[] = [
    { 
      id: '5', 
      type: 'document', 
      url: '/document.pdf', 
      fileName: 'Document.pdf', 
      fileSize: '1200000',
      timestamp: new Date('2024-01-15')
    },
    { 
      id: '6', 
      type: 'document', 
      url: '/presentation.pptx', 
      fileName: 'Presentation.pptx', 
      fileSize: '4500000',
      timestamp: new Date('2024-01-14')
    },
    { 
      id: '7', 
      type: 'document', 
      url: '/spreadsheet.xlsx', 
      fileName: 'Spreadsheet.xlsx', 
      fileSize: '890000',
      timestamp: new Date('2024-01-13')
    },
  ];

  const linkItems: MediaItem[] = [
    { 
      id: '8', 
      type: 'link', 
      url: 'https://youtube.com/watch?v=example', 
      title: 'Amazing YouTube Video',
      description: 'Check out this amazing content that was shared in our chat',
      favicon: '🎥',
      timestamp: new Date('2024-01-15')
    },
    { 
      id: '9', 
      type: 'link', 
      url: 'https://github.com/user/repo', 
      title: 'Cool GitHub Repository',
      description: 'An interesting project repository',
      favicon: '⚡',
      timestamp: new Date('2024-01-14')
    },
  ];

  const handleItemClick = (item: MediaItem) => {
    console.log('Opening item:', item);
    // Implement full-screen preview or navigation
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'media':
        return (
          <div className="grid grid-cols-3 gap-2 p-4">
            {mediaItems.map((item) => (
              <MediaPreview 
                key={item.id} 
                item={item} 
                size="medium"
                onClick={() => handleItemClick(item)}
              />
            ))}
          </div>
        );
      
      case 'files':
        return (
          <div className="p-4 space-y-2">
            {fileItems.map((item) => (
              <MediaPreview 
                key={item.id} 
                item={item} 
                onClick={() => handleItemClick(item)}
              />
            ))}
          </div>
        );
      
      case 'links':
        return (
          <div className="p-4 space-y-2">
            {linkItems.map((item) => (
              <MediaPreview 
                key={item.id} 
                item={item} 
                onClick={() => handleItemClick(item)}
              />
            ))}
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md max-h-[85vh] overflow-hidden p-0">
        <DialogHeader className="p-4 pb-0">
          <DialogTitle className="text-center">Media & Files</DialogTitle>
        </DialogHeader>
        
        {/* Tab Navigation */}
        <div className="flex border-b">
          {[
            { id: 'media', label: 'Media', icon: Image },
            { id: 'files', label: 'Files', icon: File },
            { id: 'links', label: 'Links', icon: Link }
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id as typeof activeTab)}
              className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 text-sm font-medium transition-colors ${
                activeTab === id
                  ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                  : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
            </button>
          ))}
        </div>
        
        {/* Content Area */}
        <div className="overflow-y-auto max-h-96">
          {renderContent()}
        </div>
        
        {/* Footer */}
        <div className="border-t p-4 bg-gray-50">
          <div className="text-center text-sm text-gray-500">
            {activeTab === 'media' && `${mediaItems.length} items`}
            {activeTab === 'files' && `${fileItems.length} files`}
            {activeTab === 'links' && `${linkItems.length} links`}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default MediaGalleryDialog;
