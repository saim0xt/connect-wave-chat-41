
import React, { useState } from 'react';
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { X, Download, Share, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, RotateCw } from 'lucide-react';
import { MediaItem } from './MediaPreview';

interface MediaViewerProps {
  isOpen: boolean;
  onClose: () => void;
  items: MediaItem[];
  initialIndex: number;
}

const MediaViewer: React.FC<MediaViewerProps> = ({
  isOpen,
  onClose,
  items,
  initialIndex
}) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);

  const currentItem = items[currentIndex];

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : items.length - 1));
    setZoom(1);
    setRotation(0);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev < items.length - 1 ? prev + 1 : 0));
    setZoom(1);
    setRotation(0);
  };

  const handleZoomIn = () => setZoom(prev => Math.min(prev + 0.25, 3));
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 0.25, 0.5));
  const handleRotate = () => setRotation(prev => (prev + 90) % 360);

  const handleDownload = () => {
    console.log('Downloading:', currentItem.name);
    const link = document.createElement('a');
    link.href = currentItem.url;
    link.download = currentItem.name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleShare = () => {
    console.log('Sharing:', currentItem.name);
    if (navigator.share) {
      navigator.share({
        title: currentItem.name,
        url: currentItem.url
      });
    }
  };

  if (!currentItem) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] p-0 bg-black">
        {/* Header */}
        <div className="absolute top-0 left-0 right-0 z-10 bg-black/80 text-white p-4 flex items-center justify-between">
          <div className="flex-1 min-w-0">
            <h3 className="font-medium truncate">{currentItem.name}</h3>
            <p className="text-sm text-gray-300">
              {currentIndex + 1} of {items.length}
            </p>
          </div>
          
          <div className="flex items-center space-x-2">
            {currentItem.type === 'image' && (
              <>
                <button onClick={handleZoomOut} className="p-2 hover:bg-white/20 rounded-full">
                  <ZoomOut className="w-5 h-5" />
                </button>
                <button onClick={handleZoomIn} className="p-2 hover:bg-white/20 rounded-full">
                  <ZoomIn className="w-5 h-5" />
                </button>
                <button onClick={handleRotate} className="p-2 hover:bg-white/20 rounded-full">
                  <RotateCw className="w-5 h-5" />
                </button>
              </>
            )}
            <button onClick={handleDownload} className="p-2 hover:bg-white/20 rounded-full">
              <Download className="w-5 h-5" />
            </button>
            <button onClick={handleShare} className="p-2 hover:bg-white/20 rounded-full">
              <Share className="w-5 h-5" />
            </button>
            <button onClick={onClose} className="p-2 hover:bg-white/20 rounded-full">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="relative h-[80vh] flex items-center justify-center overflow-hidden">
          {currentItem.type === 'image' ? (
            <img
              src={currentItem.url}
              alt={currentItem.name}
              className="max-w-full max-h-full object-contain transition-transform duration-200"
              style={{
                transform: `scale(${zoom}) rotate(${rotation}deg)`
              }}
            />
          ) : currentItem.type === 'video' ? (
            <video
              src={currentItem.url}
              controls
              className="max-w-full max-h-full"
            />
          ) : (
            <div className="text-white text-center">
              <p className="text-lg mb-2">Preview not available</p>
              <button
                onClick={handleDownload}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Download to view
              </button>
            </div>
          )}

          {/* Navigation */}
          {items.length > 1 && (
            <>
              <button
                onClick={goToPrevious}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 p-3 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={goToNext}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 p-3 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}
        </div>

        {/* Thumbnails */}
        {items.length > 1 && (
          <div className="absolute bottom-0 left-0 right-0 bg-black/80 p-4">
            <div className="flex space-x-2 overflow-x-auto">
              {items.map((item, index) => (
                <button
                  key={item.id}
                  onClick={() => setCurrentIndex(index)}
                  className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                    index === currentIndex ? 'border-blue-500' : 'border-transparent'
                  }`}
                >
                  {item.type === 'image' ? (
                    <img
                      src={item.thumbnail || item.url}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-600 flex items-center justify-center text-white text-xs">
                      {item.type}
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default MediaViewer;
