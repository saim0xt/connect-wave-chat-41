
import React from 'react';
import { FileText, Download, ExternalLink, Play, Image as ImageIcon } from 'lucide-react';

export interface MediaItem {
  id: string;
  type: 'image' | 'video' | 'document' | 'link';
  url: string;
  name: string;
  size?: string;
  thumbnail?: string;
  metadata?: {
    title?: string;
    description?: string;
    favicon?: string;
    duration?: string;
  };
  date: string;
}

interface MediaPreviewProps {
  item: MediaItem;
  size?: 'small' | 'medium' | 'large';
  showActions?: boolean;
  onClick?: () => void;
}

const MediaPreview: React.FC<MediaPreviewProps> = ({ 
  item, 
  size = 'medium', 
  showActions = true,
  onClick 
}) => {
  const sizeClasses = {
    small: 'w-12 h-12',
    medium: 'w-16 h-16',
    large: 'w-24 h-24'
  };

  const getFileIcon = (type: string) => {
    if (type.includes('pdf')) return '📄';
    if (type.includes('word') || type.includes('doc')) return '📝';
    if (type.includes('excel') || type.includes('sheet')) return '📊';
    if (type.includes('powerpoint') || type.includes('presentation')) return '📊';
    if (type.includes('zip') || type.includes('rar')) return '📦';
    return '📁';
  };

  const renderPreview = () => {
    switch (item.type) {
      case 'image':
        return (
          <div className={`${sizeClasses[size]} bg-gray-100 rounded-lg overflow-hidden relative group`}>
            <img 
              src={item.thumbnail || item.url} 
              alt={item.name}
              className="w-full h-full object-cover"
            />
            {showActions && (
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <button className="p-1 bg-white rounded-full">
                  <ImageIcon className="w-3 h-3" />
                </button>
              </div>
            )}
          </div>
        );
      
      case 'video':
        return (
          <div className={`${sizeClasses[size]} bg-gray-100 rounded-lg overflow-hidden relative group`}>
            {item.thumbnail ? (
              <img 
                src={item.thumbnail} 
                alt={item.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                <Play className="w-6 h-6 text-gray-500" />
              </div>
            )}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-6 h-6 bg-black/70 rounded-full flex items-center justify-center">
                <Play className="w-3 h-3 text-white ml-0.5" />
              </div>
            </div>
            {item.metadata?.duration && (
              <div className="absolute bottom-1 right-1 bg-black/70 text-white text-xs px-1 rounded">
                {item.metadata.duration}
              </div>
            )}
          </div>
        );
      
      case 'document':
        return (
          <div className={`${sizeClasses[size]} bg-gray-100 rounded-lg flex items-center justify-center`}>
            <div className="text-2xl">
              {getFileIcon(item.name.toLowerCase())}
            </div>
          </div>
        );
      
      case 'link':
        return (
          <div className={`${sizeClasses[size]} bg-blue-100 rounded-lg flex items-center justify-center`}>
            {item.metadata?.favicon ? (
              <img 
                src={item.metadata.favicon} 
                alt="Site icon"
                className="w-6 h-6"
              />
            ) : (
              <ExternalLink className="w-6 h-6 text-blue-600" />
            )}
          </div>
        );
      
      default:
        return (
          <div className={`${sizeClasses[size]} bg-gray-100 rounded-lg flex items-center justify-center`}>
            <FileText className="w-6 h-6 text-gray-500" />
          </div>
        );
    }
  };

  const handleDownload = (e: React.MouseEvent) => {
    e.stopPropagation();
    console.log('Downloading:', item.name);
    // Create download link
    const link = document.createElement('a');
    link.href = item.url;
    link.download = item.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    console.log('Sharing:', item.name);
    if (navigator.share) {
      navigator.share({
        title: item.name,
        url: item.url
      });
    }
  };

  return (
    <div 
      className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors"
      onClick={onClick}
    >
      {renderPreview()}
      
      <div className="flex-1 min-w-0">
        <p className="font-medium text-sm truncate">{item.name}</p>
        {item.metadata?.title && item.type === 'link' && (
          <p className="text-xs text-blue-600 truncate">{item.metadata.title}</p>
        )}
        {item.metadata?.description && item.type === 'link' && (
          <p className="text-xs text-gray-500 truncate">{item.metadata.description}</p>
        )}
        <div className="flex items-center space-x-2 text-xs text-gray-500">
          <span>{item.date}</span>
          {item.size && <span>• {item.size}</span>}
        </div>
      </div>
      
      {showActions && (
        <div className="flex space-x-1">
          {item.type !== 'link' && (
            <button 
              onClick={handleDownload}
              className="p-1 hover:bg-gray-200 rounded-full transition-colors"
            >
              <Download className="w-4 h-4 text-gray-600" />
            </button>
          )}
          <button 
            onClick={handleShare}
            className="p-1 hover:bg-gray-200 rounded-full transition-colors"
          >
            <ExternalLink className="w-4 h-4 text-gray-600" />
          </button>
        </div>
      )}
    </div>
  );
};

export default MediaPreview;
