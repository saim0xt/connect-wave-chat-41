import React, { useState } from 'react';
import { FileText, Download, ExternalLink, Play, Image as ImageIcon, Video, Smile, Camera, Edit, Scan } from 'lucide-react';
import VideoMessageRecorder from './VideoMessageRecorder';
import GifPicker from './GifPicker';
import StickerPicker from './StickerPicker';
import PhotoEditor from './PhotoEditor';
import DocumentScanner from './DocumentScanner';

export interface MediaItem {
  id: string;
  type: 'image' | 'video' | 'document' | 'link' | 'gif' | 'sticker' | 'video-message';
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
  onSendMedia?: (media: any) => void;
}

const MediaPreview: React.FC<MediaPreviewProps> = ({ 
  item, 
  size = 'medium', 
  showActions = true,
  onClick,
  onSendMedia
}) => {
  const [showVideoRecorder, setShowVideoRecorder] = useState(false);
  const [showGifPicker, setShowGifPicker] = useState(false);
  const [showStickerPicker, setShowStickerPicker] = useState(false);
  const [showPhotoEditor, setShowPhotoEditor] = useState(false);
  const [showDocumentScanner, setShowDocumentScanner] = useState(false);
  const [imageToEdit, setImageToEdit] = useState<string>('');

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

  const handleVideoSend = (videoBlob: Blob) => {
    const videoUrl = URL.createObjectURL(videoBlob);
    onSendMedia?.({
      type: 'video-message',
      url: videoUrl,
      blob: videoBlob
    });
    setShowVideoRecorder(false);
  };

  const handleGifSelect = (gifUrl: string) => {
    onSendMedia?.({
      type: 'gif',
      url: gifUrl
    });
    setShowGifPicker(false);
  };

  const handleStickerSelect = (stickerUrl: string) => {
    onSendMedia?.({
      type: 'sticker',
      url: stickerUrl
    });
    setShowStickerPicker(false);
  };

  const handlePhotoEdit = (editedImageBlob: Blob) => {
    const imageUrl = URL.createObjectURL(editedImageBlob);
    onSendMedia?.({
      type: 'image',
      url: imageUrl,
      blob: editedImageBlob
    });
    setShowPhotoEditor(false);
  };

  const handleDocumentScan = (scannedBlob: Blob) => {
    const documentUrl = URL.createObjectURL(scannedBlob);
    onSendMedia?.({
      type: 'document',
      url: documentUrl,
      blob: scannedBlob
    });
    setShowDocumentScanner(false);
  };

  const renderPreview = () => {
    switch (item.type) {
      case 'video-message':
        return (
          <div className={`${sizeClasses[size]} bg-gray-100 rounded-lg overflow-hidden relative group`}>
            <video 
              src={item.url} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-6 h-6 bg-black/70 rounded-full flex items-center justify-center">
                <Play className="w-3 h-3 text-white ml-0.5" />
              </div>
            </div>
            <div className="absolute top-1 left-1 bg-red-500 text-white text-xs px-1 rounded">
              MSG
            </div>
          </div>
        );

      case 'gif':
        return (
          <div className={`${sizeClasses[size]} bg-gray-100 rounded-lg overflow-hidden relative group`}>
            <img 
              src={item.url} 
              alt="GIF"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-1 right-1 bg-black/70 text-white text-xs px-1 rounded">
              GIF
            </div>
          </div>
        );

      case 'sticker':
        return (
          <div className={`${sizeClasses[size]} bg-transparent rounded-lg overflow-hidden relative group flex items-center justify-center`}>
            <div className="text-4xl">
              {item.url}
            </div>
          </div>
        );

      case 'image':
        return (
          <div className={`${sizeClasses[size]} bg-gray-100 rounded-lg overflow-hidden relative group`}>
            <img 
              src={item.thumbnail || item.url} 
              alt={item.name}
              className="w-full h-full object-cover"
            />
            {showActions && (
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-1">
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    setImageToEdit(item.url);
                    setShowPhotoEditor(true);
                  }}
                  className="p-1 bg-white rounded-full"
                >
                  <Edit className="w-3 h-3" />
                </button>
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
    <>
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
            {/* Media Creation Actions */}
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setShowVideoRecorder(true);
              }}
              className="p-1 hover:bg-gray-200 rounded-full transition-colors"
              title="Record Video Message"
            >
              <Video className="w-4 h-4 text-gray-600" />
            </button>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setShowGifPicker(true);
              }}
              className="p-1 hover:bg-gray-200 rounded-full transition-colors"
              title="Send GIF"
            >
              <Smile className="w-4 h-4 text-gray-600" />
            </button>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setShowDocumentScanner(true);
              }}
              className="p-1 hover:bg-gray-200 rounded-full transition-colors"
              title="Scan Document"
            >
              <Scan className="w-4 h-4 text-gray-600" />
            </button>
            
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

      {/* Modals */}
      {showVideoRecorder && (
        <VideoMessageRecorder
          onSend={handleVideoSend}
          onCancel={() => setShowVideoRecorder(false)}
        />
      )}

      {showGifPicker && (
        <GifPicker
          onSelectGif={handleGifSelect}
          onClose={() => setShowGifPicker(false)}
        />
      )}

      {showStickerPicker && (
        <StickerPicker
          onSelectSticker={handleStickerSelect}
          onClose={() => setShowStickerPicker(false)}
        />
      )}

      {showPhotoEditor && imageToEdit && (
        <PhotoEditor
          imageUrl={imageToEdit}
          onSave={handlePhotoEdit}
          onCancel={() => {
            setShowPhotoEditor(false);
            setImageToEdit('');
          }}
        />
      )}

      {showDocumentScanner && (
        <DocumentScanner
          onScanComplete={handleDocumentScan}
          onCancel={() => setShowDocumentScanner(false)}
        />
      )}
    </>
  );
};

export default MediaPreview;
