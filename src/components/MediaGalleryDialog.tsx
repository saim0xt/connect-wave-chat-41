
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Image, File, Share } from 'lucide-react';
import MediaPreview, { MediaItem } from './MediaPreview';
import MediaViewer from './MediaViewer';

interface MediaGalleryDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

const MediaGalleryDialog: React.FC<MediaGalleryDialogProps> = ({
  isOpen,
  onClose
}) => {
  const [activeTab, setActiveTab] = useState<'media' | 'files' | 'links'>('media');
  const [viewerOpen, setViewerOpen] = useState(false);
  const [viewerIndex, setViewerIndex] = useState(0);

  const mediaItems: MediaItem[] = [
    { 
      id: '1', 
      type: 'image', 
      url: '/placeholder.svg', 
      name: 'IMG_001.jpg', 
      size: '2.4 MB', 
      date: '2024-01-15',
      thumbnail: '/placeholder.svg'
    },
    { 
      id: '2', 
      type: 'image', 
      url: '/placeholder.svg', 
      name: 'IMG_002.jpg', 
      size: '1.8 MB', 
      date: '2024-01-14',
      thumbnail: '/placeholder.svg'
    },
    { 
      id: '3', 
      type: 'video', 
      url: '/placeholder.svg', 
      name: 'VID_001.mp4', 
      size: '15.2 MB', 
      date: '2024-01-13',
      thumbnail: '/placeholder.svg',
      metadata: { duration: '2:35' }
    },
    { 
      id: '4', 
      type: 'image', 
      url: '/placeholder.svg', 
      name: 'IMG_003.jpg', 
      size: '3.1 MB', 
      date: '2024-01-12',
      thumbnail: '/placeholder.svg'
    },
  ];

  const fileItems: MediaItem[] = [
    { 
      id: '5', 
      type: 'document', 
      url: '/document.pdf', 
      name: 'Document.pdf', 
      size: '1.2 MB', 
      date: '2024-01-15' 
    },
    { 
      id: '6', 
      type: 'document', 
      url: '/presentation.pptx', 
      name: 'Presentation.pptx', 
      size: '4.5 MB', 
      date: '2024-01-14' 
    },
    { 
      id: '7', 
      type: 'document', 
      url: '/spreadsheet.xlsx', 
      name: 'Spreadsheet.xlsx', 
      size: '890 KB', 
      date: '2024-01-13' 
    },
  ];

  const linkItems: MediaItem[] = [
    { 
      id: '8', 
      type: 'link', 
      url: 'https://youtube.com/watch?v=...', 
      name: 'YouTube Video', 
      date: '2024-01-15',
      metadata: {
        title: 'Amazing Video Tutorial',
        description: 'Learn something new with this comprehensive guide',
        favicon: '🎥'
      }
    },
    { 
      id: '9', 
      type: 'link', 
      url: 'https://github.com/user/repo', 
      name: 'GitHub Repository', 
      date: '2024-01-14',
      metadata: {
        title: 'Cool Project Repository',
        description: 'Open source project with lots of features',
        favicon: '💻'
      }
    },
  ];

  const handleMediaClick = (index: number) => {
    if (activeTab === 'media') {
      setViewerIndex(index);
      setViewerOpen(true);
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'media':
        return (
          <div className="p-4 space-y-2">
            {mediaItems.map((item, index) => (
              <MediaPreview
                key={item.id}
                item={item}
                size="medium"
                onClick={() => handleMediaClick(index)}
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
                size="medium"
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
                size="medium"
                onClick={() => window.open(item.url, '_blank')}
              />
            ))}
          </div>
        );
      
      default:
        return null;
    }
  };

  const getCurrentItems = () => {
    switch (activeTab) {
      case 'media': return mediaItems;
      case 'files': return fileItems;
      case 'links': return linkItems;
      default: return [];
    }
  };

  return (
    <>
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
              { id: 'links', label: 'Links', icon: Share }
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
              {getCurrentItems().length} items
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <MediaViewer
        isOpen={viewerOpen}
        onClose={() => setViewerOpen(false)}
        items={mediaItems}
        initialIndex={viewerIndex}
      />
    </>
  );
};

export default MediaGalleryDialog;
