
import React, { useState } from 'react';
import { Image, FileText, Download, Calendar, Search, Filter, X, Play, File } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

interface MediaGalleryDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

interface MediaItem {
  id: string;
  type: 'image' | 'video' | 'document' | 'audio';
  name: string;
  size: string;
  date: string;
  thumbnail?: string;
}

const MediaGalleryDialog: React.FC<MediaGalleryDialogProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'all' | 'images' | 'videos' | 'documents'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<MediaItem | null>(null);

  const mediaItems: MediaItem[] = [
    { id: '1', type: 'image', name: 'Project Screenshot.jpg', size: '2.4 MB', date: '2024-01-15' },
    { id: '2', type: 'video', name: 'Demo Video.mp4', size: '15.7 MB', date: '2024-01-14' },
    { id: '3', type: 'document', name: 'Meeting Notes.pdf', size: '1.2 MB', date: '2024-01-13' },
    { id: '4', type: 'image', name: 'Team Photo.jpg', size: '3.1 MB', date: '2024-01-12' },
    { id: '5', type: 'document', name: 'Proposal.docx', size: '850 KB', date: '2024-01-11' },
    { id: '6', type: 'video', name: 'Tutorial.mp4', size: '22.3 MB', date: '2024-01-10' },
  ];

  const filteredItems = mediaItems.filter(item => {
    const matchesTab = activeTab === 'all' || 
      (activeTab === 'images' && item.type === 'image') ||
      (activeTab === 'videos' && item.type === 'video') ||
      (activeTab === 'documents' && (item.type === 'document' || item.type === 'audio'));
    
    const matchesSearch = searchQuery === '' || 
      item.name.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesTab && matchesSearch;
  });

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'image': return <Image className="w-8 h-8 text-blue-500" />;
      case 'video': return <Play className="w-8 h-8 text-red-500" />;
      case 'document': return <FileText className="w-8 h-8 text-green-500" />;
      case 'audio': return <File className="w-8 h-8 text-purple-500" />;
      default: return <File className="w-8 h-8 text-gray-500" />;
    }
  };

  const downloadFile = (item: MediaItem) => {
    console.log('Downloading file:', item.name);
    // Create a dummy download
    const element = document.createElement('a');
    const file = new Blob(['Sample file content'], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = item.name;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const getItemCount = (tab: string) => {
    switch (tab) {
      case 'all': return mediaItems.length;
      case 'images': return mediaItems.filter(item => item.type === 'image').length;
      case 'videos': return mediaItems.filter(item => item.type === 'video').length;
      case 'documents': return mediaItems.filter(item => item.type === 'document' || item.type === 'audio').length;
      default: return 0;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-3">
            <Image className="w-6 h-6 text-green-600" />
            <span>Media, Links & Files</span>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search files..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>

          {/* Filter Tabs */}
          <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
            {[
              { id: 'all', label: 'All', count: getItemCount('all') },
              { id: 'images', label: 'Images', count: getItemCount('images') },
              { id: 'videos', label: 'Videos', count: getItemCount('videos') },
              { id: 'documents', label: 'Documents', count: getItemCount('documents') }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-white text-green-700 shadow-sm'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                {tab.label} ({tab.count})
              </button>
            ))}
          </div>

          {/* Media Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => setSelectedItem(item)}
              >
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0">
                    {getFileIcon(item.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{item.name}</p>
                    <p className="text-xs text-gray-500">{item.size}</p>
                    <div className="flex items-center space-x-1 mt-1">
                      <Calendar className="w-3 h-3 text-gray-400" />
                      <span className="text-xs text-gray-500">{item.date}</span>
                    </div>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      downloadFile(item);
                    }}
                    className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-12">
              <div className="w-16 h-16 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <Image className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No files found</h3>
              <p className="text-gray-500">
                {searchQuery ? 'Try adjusting your search terms' : 'No media files shared yet'}
              </p>
            </div>
          )}
        </div>

        {/* File Preview Modal */}
        {selectedItem && (
          <Dialog open={!!selectedItem} onOpenChange={() => setSelectedItem(null)}>
            <DialogContent className="sm:max-w-2xl">
              <DialogHeader>
                <DialogTitle className="flex items-center justify-between">
                  <span>{selectedItem.name}</span>
                  <button
                    onClick={() => setSelectedItem(null)}
                    className="p-2 hover:bg-gray-100 rounded-lg"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </DialogTitle>
              </DialogHeader>
              
              <div className="space-y-4">
                <div className="flex items-center justify-center h-64 bg-gray-100 rounded-lg">
                  {getFileIcon(selectedItem.type)}
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-gray-700">Size:</span>
                    <span className="ml-2 text-gray-600">{selectedItem.size}</span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Date:</span>
                    <span className="ml-2 text-gray-600">{selectedItem.date}</span>
                  </div>
                </div>
                
                <button
                  onClick={() => downloadFile(selectedItem)}
                  className="w-full flex items-center justify-center space-x-2 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  <Download className="w-5 h-5" />
                  <span>Download</span>
                </button>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default MediaGalleryDialog;
