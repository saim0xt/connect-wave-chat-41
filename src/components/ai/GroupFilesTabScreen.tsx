
import React, { useState } from 'react';
import { File, Image, Video, Download, Search, Filter, Calendar, User, FileText, Music } from 'lucide-react';
import CompactBottomSheet from '../CompactBottomSheet';

interface SharedFile {
  id: number;
  name: string;
  type: 'image' | 'video' | 'document' | 'audio' | 'other';
  size: string;
  sharedBy: string;
  sharedAt: string;
  url: string;
  thumbnail?: string;
}

interface GroupFilesTabScreenProps {
  isOpen: boolean;
  onClose: () => void;
  groupName: string;
}

const GroupFilesTabScreen: React.FC<GroupFilesTabScreenProps> = ({ isOpen, onClose, groupName }) => {
  const [files] = useState<SharedFile[]>([
    {
      id: 1,
      name: 'Project_Proposal.pdf',
      type: 'document',
      size: '2.3 MB',
      sharedBy: 'Alice',
      sharedAt: '2024-01-20',
      url: '#'
    },
    {
      id: 2,
      name: 'team_photo.jpg',
      type: 'image',
      size: '1.8 MB',
      sharedBy: 'Bob',
      sharedAt: '2024-01-19',
      url: '#',
      thumbnail: '/placeholder.svg'
    },
    {
      id: 3,
      name: 'meeting_recording.mp4',
      type: 'video',
      size: '45.2 MB',
      sharedBy: 'Charlie',
      sharedAt: '2024-01-18',
      url: '#'
    },
    {
      id: 4,
      name: 'presentation.pptx',
      type: 'document',
      size: '5.1 MB',
      sharedBy: 'Diana',
      sharedAt: '2024-01-17',
      url: '#'
    },
    {
      id: 5,
      name: 'background_music.mp3',
      type: 'audio',
      size: '3.7 MB',
      sharedBy: 'Emma',
      sharedAt: '2024-01-16',
      url: '#'
    }
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'image': return <Image className="w-4 h-4 text-green-500" />;
      case 'video': return <Video className="w-4 h-4 text-blue-500" />;
      case 'document': return <FileText className="w-4 h-4 text-red-500" />;
      case 'audio': return <Music className="w-4 h-4 text-purple-500" />;
      default: return <File className="w-4 h-4 text-gray-500" />;
    }
  };

  const getFileTypeColor = (type: string) => {
    switch (type) {
      case 'image': return 'bg-green-100 text-green-800';
      case 'video': return 'bg-blue-100 text-blue-800';
      case 'document': return 'bg-red-100 text-red-800';
      case 'audio': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredFiles = files.filter(file => {
    const matchesSearch = file.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         file.sharedBy.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = selectedFilter === 'all' || file.type === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  const handleDownload = (file: SharedFile) => {
    console.log('Downloading file:', file.name);
  };

  const totalSize = files.reduce((acc, file) => {
    const sizeNum = parseFloat(file.size);
    return acc + (file.size.includes('MB') ? sizeNum : sizeNum / 1000);
  }, 0);

  return (
    <CompactBottomSheet isOpen={isOpen} onClose={onClose} title={`Files - ${groupName}`} height="lg">
      <div className="p-4 space-y-4">
        {/* Stats */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <File className="w-4 h-4 text-blue-600" />
              <span className="text-sm text-blue-700">{files.length} files shared</span>
            </div>
            <span className="text-sm text-blue-700 font-medium">{totalSize.toFixed(1)} MB total</span>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="space-y-2">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search files..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-gray-400" />
            <select
              value={selectedFilter}
              onChange={(e) => setSelectedFilter(e.target.value)}
              className="flex-1 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Files</option>
              <option value="image">Images</option>
              <option value="video">Videos</option>
              <option value="document">Documents</option>
              <option value="audio">Audio</option>
            </select>
          </div>
        </div>

        {/* Files List */}
        <div className="space-y-2 max-h-80 overflow-y-auto">
          {filteredFiles.map((file) => (
            <div key={file.id} className="bg-white border border-gray-200 rounded-lg p-3 hover:bg-gray-50 transition-colors">
              <div className="flex items-center space-x-3">
                {file.type === 'image' && file.thumbnail ? (
                  <img src={file.thumbnail} alt={file.name} className="w-10 h-10 rounded object-cover" />
                ) : (
                  <div className="w-10 h-10 bg-gray-100 rounded flex items-center justify-center">
                    {getFileIcon(file.type)}
                  </div>
                )}

                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-gray-900 truncate">{file.name}</h4>
                  <div className="flex items-center space-x-3 text-sm text-gray-600 mt-1">
                    <span className={`px-2 py-1 rounded text-xs ${getFileTypeColor(file.type)}`}>
                      {file.type}
                    </span>
                    <span>{file.size}</span>
                    <div className="flex items-center space-x-1">
                      <User className="w-3 h-3" />
                      <span>{file.sharedBy}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-3 h-3" />
                      <span>{file.sharedAt}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => handleDownload(file)}
                  className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  <Download className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}

          {filteredFiles.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              <File className="w-12 h-12 mx-auto mb-2 text-gray-300" />
              <p>No files found</p>
            </div>
          )}
        </div>
      </div>
    </CompactBottomSheet>
  );
};

export default GroupFilesTabScreen;
