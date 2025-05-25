
import React, { useState } from 'react';
import { File, Image, Video, Download, Search, Calendar, User } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { ScrollArea } from './ui/scroll-area';

interface MediaFile {
  id: string;
  name: string;
  type: 'image' | 'video' | 'document' | 'audio';
  url: string;
  size: string;
  uploadedBy: string;
  uploadedAt: string;
  thumbnail?: string;
}

interface GroupFilesDialogProps {
  isOpen: boolean;
  onClose: () => void;
  groupName: string;
}

const GroupFilesDialog: React.FC<GroupFilesDialogProps> = ({ isOpen, onClose, groupName }) => {
  const [activeTab, setActiveTab] = useState<'media' | 'files' | 'links'>('media');
  const [searchQuery, setSearchQuery] = useState('');

  // Sample data
  const mediaFiles: MediaFile[] = [
    {
      id: '1',
      name: 'vacation-photo.jpg',
      type: 'image',
      url: '/placeholder.svg',
      size: '2.4 MB',
      uploadedBy: 'Sarah',
      uploadedAt: '2024-01-15',
      thumbnail: '/placeholder.svg'
    },
    {
      id: '2',
      name: 'presentation.pdf',
      type: 'document',
      url: '#',
      size: '5.2 MB',
      uploadedBy: 'Alex',
      uploadedAt: '2024-01-14'
    },
    {
      id: '3',
      name: 'meeting-recording.mp4',
      type: 'video',
      url: '#',
      size: '124 MB',
      uploadedBy: 'You',
      uploadedAt: '2024-01-13'
    }
  ];

  const links = [
    { url: 'https://github.com/project', title: 'Project Repository', sharedBy: 'Alex', date: '2024-01-15' },
    { url: 'https://docs.google.com/document', title: 'Meeting Notes', sharedBy: 'Sarah', date: '2024-01-14' }
  ];

  const filteredFiles = mediaFiles.filter(file => 
    file.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    file.uploadedBy.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'image': return <Image className="w-5 h-5 text-green-600" />;
      case 'video': return <Video className="w-5 h-5 text-purple-600" />;
      default: return <File className="w-5 h-5 text-blue-600" />;
    }
  };

  const downloadFile = (file: MediaFile) => {
    console.log('Downloading file:', file.name);
    // Implement download logic
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-4xl h-[90vh] flex flex-col p-0">
        <DialogHeader className="p-6 border-b">
          <DialogTitle className="text-xl font-semibold">
            {groupName} - Shared Content
          </DialogTitle>
        </DialogHeader>

        {/* Tabs */}
        <div className="flex border-b bg-gray-50 px-6">
          {[
            { id: 'media', label: 'Media & Files', count: mediaFiles.length },
            { id: 'links', label: 'Links', count: links.length }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="p-6 border-b">
          <div className="relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search files..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Content */}
        <ScrollArea className="flex-1 p-6">
          {activeTab === 'media' && (
            <div className="space-y-4">
              {/* Media Grid for Images */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Images & Videos</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  {filteredFiles.filter(f => f.type === 'image' || f.type === 'video').map(file => (
                    <div key={file.id} className="group relative bg-gray-100 rounded-lg overflow-hidden aspect-square">
                      <img 
                        src={file.thumbnail || file.url} 
                        alt={file.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all flex items-center justify-center">
                        <button
                          onClick={() => downloadFile(file)}
                          className="opacity-0 group-hover:opacity-100 p-2 bg-white rounded-full hover:bg-gray-100 transition-all"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-75 text-white p-2">
                        <p className="text-xs truncate">{file.name}</p>
                        <p className="text-xs opacity-75">{file.uploadedBy}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Documents List */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Documents</h3>
                <div className="space-y-2">
                  {filteredFiles.filter(f => f.type === 'document').map(file => (
                    <div key={file.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      {getFileIcon(file.type)}
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-gray-900 truncate">{file.name}</p>
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <span className="flex items-center space-x-1">
                            <User className="w-3 h-3" />
                            <span>{file.uploadedBy}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <Calendar className="w-3 h-3" />
                            <span>{new Date(file.uploadedAt).toLocaleDateString()}</span>
                          </span>
                          <span>{file.size}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => downloadFile(file)}
                        className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-200 rounded-lg"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'links' && (
            <div className="space-y-3">
              {links.map((link, index) => (
                <div key={index} className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <a 
                    href={link.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block font-medium text-blue-600 hover:text-blue-800 truncate"
                  >
                    {link.title}
                  </a>
                  <p className="text-sm text-gray-600 truncate">{link.url}</p>
                  <div className="flex items-center space-x-4 text-xs text-gray-500 mt-2">
                    <span>Shared by {link.sharedBy}</span>
                    <span>{new Date(link.date).toLocaleDateString()}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};

export default GroupFilesDialog;
