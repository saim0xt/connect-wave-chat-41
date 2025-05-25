
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Image, File, Video, Download, Search, Calendar, Filter } from 'lucide-react';

interface MediaGalleryDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

const MediaGalleryDialog: React.FC<MediaGalleryDialogProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'media' | 'files' | 'links'>('media');
  const [searchQuery, setSearchQuery] = useState('');

  const mediaItems = [
    { id: 1, type: 'image', url: '/placeholder.svg', name: 'Photo 1', date: '2024-01-15' },
    { id: 2, type: 'video', url: '/placeholder.svg', name: 'Video 1', date: '2024-01-14' },
    { id: 3, type: 'image', url: '/placeholder.svg', name: 'Photo 2', date: '2024-01-13' },
    { id: 4, type: 'image', url: '/placeholder.svg', name: 'Photo 3', date: '2024-01-12' },
  ];

  const fileItems = [
    { id: 1, name: 'Project Proposal.pdf', size: '2.4 MB', date: '2024-01-15', type: 'pdf' },
    { id: 2, name: 'Meeting Notes.docx', size: '156 KB', date: '2024-01-14', type: 'doc' },
    { id: 3, name: 'Budget.xlsx', size: '890 KB', date: '2024-01-13', type: 'excel' },
  ];

  const linkItems = [
    { id: 1, url: 'https://example.com/article', title: 'Interesting Article', date: '2024-01-15' },
    { id: 2, url: 'https://github.com/project', title: 'GitHub Repository', date: '2024-01-14' },
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh]">
        <DialogHeader>
          <DialogTitle>Media & Files</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search media and files..."
              className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          {/* Tabs */}
          <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
            <button
              onClick={() => setActiveTab('media')}
              className={`flex-1 flex items-center justify-center space-x-2 py-2 rounded-md transition-colors ${
                activeTab === 'media' ? 'bg-white shadow-sm' : 'text-gray-600'
              }`}
            >
              <Image className="w-4 h-4" />
              <span>Media</span>
            </button>
            <button
              onClick={() => setActiveTab('files')}
              className={`flex-1 flex items-center justify-center space-x-2 py-2 rounded-md transition-colors ${
                activeTab === 'files' ? 'bg-white shadow-sm' : 'text-gray-600'
              }`}
            >
              <File className="w-4 h-4" />
              <span>Files</span>
            </button>
            <button
              onClick={() => setActiveTab('links')}
              className={`flex-1 flex items-center justify-center space-x-2 py-2 rounded-md transition-colors ${
                activeTab === 'links' ? 'bg-white shadow-sm' : 'text-gray-600'
              }`}
            >
              <Calendar className="w-4 h-4" />
              <span>Links</span>
            </button>
          </div>

          {/* Content */}
          <div className="max-h-96 overflow-y-auto">
            {activeTab === 'media' && (
              <div className="grid grid-cols-3 gap-2">
                {mediaItems.map((item) => (
                  <div key={item.id} className="relative group cursor-pointer">
                    <div className="aspect-square bg-gray-200 rounded-lg overflow-hidden">
                      <img src={item.url} alt={item.name} className="w-full h-full object-cover" />
                      {item.type === 'video' && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Video className="w-8 h-8 text-white" />
                        </div>
                      )}
                    </div>
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
                      <Download className="w-6 h-6 text-white" />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'files' && (
              <div className="space-y-2">
                {fileItems.map((item) => (
                  <div key={item.id} className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <File className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium truncate">{item.name}</p>
                      <p className="text-sm text-gray-500">{item.size} • {item.date}</p>
                    </div>
                    <button className="p-2 hover:bg-gray-100 rounded-lg">
                      <Download className="w-4 h-4 text-gray-500" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'links' && (
              <div className="space-y-2">
                {linkItems.map((item) => (
                  <div key={item.id} className="p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                    <p className="font-medium text-blue-600 hover:underline">{item.title}</p>
                    <p className="text-sm text-gray-500 truncate">{item.url}</p>
                    <p className="text-xs text-gray-400 mt-1">{item.date}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default MediaGalleryDialog;
