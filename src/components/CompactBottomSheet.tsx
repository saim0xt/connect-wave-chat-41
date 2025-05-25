
import React from 'react';
import { X } from 'lucide-react';
import { ScrollArea } from './ui/scroll-area';

interface CompactBottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  height?: 'sm' | 'md' | 'lg' | 'xl';
}

const CompactBottomSheet: React.FC<CompactBottomSheetProps> = ({ 
  isOpen, 
  onClose, 
  title, 
  children, 
  height = 'md' 
}) => {
  if (!isOpen) return null;

  const heightClasses = {
    sm: 'max-h-[40vh] min-h-[30vh]',
    md: 'max-h-[60vh] min-h-[40vh]',
    lg: 'max-h-[80vh] min-h-[60vh]',
    xl: 'max-h-[90vh] min-h-[70vh]'
  };

  return (
    <div 
      className="fixed inset-0 bg-black/30 flex items-end justify-center z-50 p-2"
      onClick={onClose}
    >
      <div 
        className={`bg-white rounded-t-2xl w-full max-w-md ${heightClasses[height]} animate-slide-in-bottom shadow-2xl flex flex-col overflow-hidden`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header - Fixed */}
        <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gray-50 rounded-t-2xl flex-shrink-0">
          <h3 className="text-lg font-semibold text-gray-900 truncate pr-4">{title}</h3>
          <button 
            onClick={onClose}
            className="p-1.5 hover:bg-gray-200 rounded-full transition-colors flex-shrink-0"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>
        
        {/* Content with ScrollArea - Scrollable */}
        <div className="flex-1 overflow-hidden">
          <ScrollArea className="h-full">
            <div className="p-0">
              {children}
            </div>
          </ScrollArea>
        </div>
      </div>
    </div>
  );
};

export default CompactBottomSheet;
