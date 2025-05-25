
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Image, File, Download, Share, Trash2, Eye } from 'lucide-react';

interface MediaGalleryDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

const MediaGalleryDialog: React.FC<MediaGalleryDialogProps> = ({
  isOpen,
  onClose
}) => {
  const [activeTab, setActiveTab] = useState<'media' | 'files' | 'links'>('media');

  const mediaItems = [
    { id: 1, type: 'image', url: '/placeholder.svg', name: 'IMG_001.jpg', size: '2.4 MB', date: '2024-01-15' },
    { id: 2, type: 'image', url: '/placeholder.svg', name: 'IMG_002.jpg', size: '1.8 MB', date: '2024-01-14' },
    { id: 3, type: 'video', url: '/placeholder.svg', name: 'VID_001.mp4', size: '15.2 MB', date: '2024-01-13' },
    { id: 4, type: 'image', url: '/placeholder.svg', name: 'IMG_003.jpg', size: '3.1 MB', date: '2024-01-12' },
    { id: 5, type: 'image', url: '/placeholder.svg', name: 'IMG_004.jpg', size: '2.7 MB', date: '2024-01-11' },
    { id: 6, type: 'video', url: '/placeholder.svg', name: 'VID_002.mp4', size: '22.5 MB', date: '2024-01-10' },
  ];

  const fileItems = [
    { id: 1, name: 'Document.pdf', size: '1.2 MB', date: '2024-01-15', type: 'pdf' },
    { id: 2, name: 'Presentation.pptx', size: '4.5 MB', date: '2024-01-14', type: 'presentation' },
    { id: 3, name: 'Spreadsheet.xlsx', size: '890 KB', date: '2024-01-13', type: 'spreadsheet' },
    { id: 4, name: 'Report.docx', size: '2.1 MB', date: '2024-01-12', type: 'document' },
  ];

  const linkItems = [
    { id: 1, title: 'YouTube Video', url: 'https://youtube.com/watch?v=...', date: '2024-01-15' },
    { id: 2, title: 'GitHub Repository', url: 'https://github.com/user/repo', date: '2024-01-14' },
    { id: 3, title: 'Article Link', url: 'https://example.com/article', date: '2024-01-13' },
  ];

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'pdf':
        return '📄';
      case 'presentation':
        return '📊';
      case 'spreadsheet':
        return '📈';
      case 'document':
        return '📝';
      default:
        return '📁';
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'media':
        return (
          <div className="grid grid-cols-3 gap-2 p-4">
            {mediaItems.map((item) => (
              <div key={item.id} className="relative group aspect-square bg-gray-100 rounded-lg overflow-hidden">
                <img 
                  src={item.url} 
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
                {item.type === 'video' && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                    <div className="w-8 h-8 bg-white/90 rounded-full flex items-center justify-center">
                      <div className="w-0 h-0 border-l-4 border-l-gray-800 border-y-2 border-y-transparent ml-1"></div>
                    </div>
                  </div>
                )}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <div className="flex space-x-2">
                    <button className="p-1 bg-white rounded-full hover:bg-gray-100 transition-colors">
                      <Eye className="w-4 h-4" />
                    </button>
                    <button className="p-1 bg-white rounded-full hover:bg-gray-100 transition-colors">
                      <Download className="w-4 h-4" />
                    </button>
                    <button className="p-1 bg-white rounded-full hover:bg-gray-100 transition-colors">
                      <Share className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        );
      
      case 'files':
        return (
          <div className="p-4 space-y-2">
            {fileItems.map((item) => (
              <div key={item.id} className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                <div className="text-2xl flex-shrink-0">
                  {getFileIcon(item.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate">{item.name}</p>
                  <p className="text-xs text-gray-500">{item.size} • {item.date}</p>
                </div>
                <div className="flex space-x-1">
                  <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                    <Download className="w-4 h-4 text-gray-600" />
                  </button>
                  <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                    <Share className="w-4 h-4 text-gray-600" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        );
      
      case 'links':
        return (
          <div className="p-4 space-y-2">
            {linkItems.map((item) => (
              <div key={item.id} className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  🔗
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate">{item.title}</p>
                  <p className="text-xs text-gray-500 truncate">{item.url}</p>
                  <p className="text-xs text-gray-400">{item.date}</p>
                </div>
                <div className="flex space-x-1">
                  <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                    <Share className="w-4 h-4 text-gray-600" />
                  </button>
                </div>
              </div>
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
