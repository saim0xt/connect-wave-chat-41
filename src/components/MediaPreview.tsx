
import React, { useState } from 'react';
import { Play, Download, Share, Eye, FileText, Link, Image as ImageIcon, Film, Music } from 'lucide-react';
import { MediaItem } from '../types/Message';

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
  const [imageError, setImageError] = useState(false);

  const sizeClasses = {
    small: 'w-16 h-16',
    medium: 'w-24 h-24',
    large: 'w-32 h-32'
  };

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'image':
        return ImageIcon;
      case 'video':
        return Film;
      case 'audio':
        return Music;
      case 'document':
        return FileText;
      case 'link':
        return Link;
      default:
        return FileText;
    }
  };

  const formatFileSize = (bytes?: string) => {
    if (!bytes) return '';
    const size = parseInt(bytes);
    if (size < 1024) return `${size}B`;
    if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)}KB`;
    return `${(size / (1024 * 1024)).toFixed(1)}MB`;
  };

  const renderPreview = () => {
    switch (item.type) {
      case 'image':
        return (
          <div className={`${sizeClasses[size]} relative bg-gray-100 rounded-lg overflow-hidden group cursor-pointer`} onClick={onClick}>
            {!imageError ? (
              <img 
                src={item.thumbnail || item.url} 
                alt={item.fileName || 'Image'}
                className="w-full h-full object-cover"
                onError={() => setImageError(true)}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gray-200">
                <ImageIcon className="w-6 h-6 text-gray-400" />
              </div>
            )}
            {showActions && (
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                <Eye className="w-5 h-5 text-white" />
              </div>
            )}
          </div>
        );

      case 'video':
        return (
          <div className={`${sizeClasses[size]} relative bg-gray-100 rounded-lg overflow-hidden group cursor-pointer`} onClick={onClick}>
            {item.thumbnail && !imageError ? (
              <img 
                src={item.thumbnail} 
                alt={item.fileName || 'Video'}
                className="w-full h-full object-cover"
                onError={() => setImageError(true)}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gray-200">
                <Film className="w-6 h-6 text-gray-400" />
              </div>
            )}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-8 h-8 bg-black/70 rounded-full flex items-center justify-center">
                <Play className="w-4 h-4 text-white ml-0.5" />
              </div>
            </div>
            {item.duration && (
              <div className="absolute bottom-1 right-1 bg-black/70 text-white text-xs px-1 rounded">
                {item.duration}
              </div>
            )}
          </div>
        );

      case 'link':
        return (
          <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg border cursor-pointer hover:bg-gray-100 transition-colors" onClick={onClick}>
            {item.favicon ? (
              <img src={item.favicon} alt="" className="w-6 h-6 flex-shrink-0" />
            ) : (
              <Link className="w-6 h-6 text-gray-400 flex-shrink-0" />
            )}
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm truncate">{item.title || item.url}</p>
              {item.description && (
                <p className="text-xs text-gray-500 truncate">{item.description}</p>
              )}
              <p className="text-xs text-gray-400 truncate">{item.url}</p>
            </div>
          </div>
        );

      default:
        const Icon = getFileIcon(item.type);
        return (
          <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg border cursor-pointer hover:bg-gray-100 transition-colors" onClick={onClick}>
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <Icon className="w-5 h-5 text-blue-600" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm truncate">{item.fileName || 'Document'}</p>
              <p className="text-xs text-gray-500">{formatFileSize(item.fileSize)}</p>
            </div>
            {showActions && (
              <div className="flex space-x-1">
                <button className="p-1 hover:bg-gray-200 rounded transition-colors">
                  <Download className="w-4 h-4 text-gray-600" />
                </button>
                <button className="p-1 hover:bg-gray-200 rounded transition-colors">
                  <Share className="w-4 h-4 text-gray-600" />
                </button>
              </div>
            )}
          </div>
        );
    }
  };

  return renderPreview();
};

export default MediaPreview;
