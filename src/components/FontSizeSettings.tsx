
import React, { useState } from 'react';
import { Type, Check, Eye } from 'lucide-react';

interface FontSizeSettingsProps {
  onFontSizeChange: (size: string) => void;
  currentSize: string;
}

const FontSizeSettings: React.FC<FontSizeSettingsProps> = ({ onFontSizeChange, currentSize }) => {
  const [selectedSize, setSelectedSize] = useState(currentSize);

  const fontSizes = [
    { id: 'small', name: 'Small', size: '14px', description: 'Compact text for more content' },
    { id: 'medium', name: 'Medium', size: '16px', description: 'Standard reading size' },
    { id: 'large', name: 'Large', size: '18px', description: 'Comfortable reading' },
    { id: 'extra-large', name: 'Extra Large', size: '20px', description: 'Enhanced accessibility' },
    { id: 'huge', name: 'Huge', size: '24px', description: 'Maximum readability' }
  ];

  const handleSizeChange = (sizeId: string) => {
    setSelectedSize(sizeId);
    onFontSizeChange(sizeId);
    
    // Apply font size to CSS variables
    const size = fontSizes.find(s => s.id === sizeId);
    if (size) {
      document.documentElement.style.setProperty('--app-font-size', size.size);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Font Size</h2>
        <p className="text-gray-600">Choose your preferred text size for better readability</p>
      </div>

      {/* Preview */}
      <div className="bg-gray-50 rounded-xl p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Eye className="w-5 h-5 text-gray-600" />
          <span className="font-medium text-gray-900">Preview</span>
        </div>
        <div className="space-y-3">
          <p 
            className="text-gray-900 font-medium"
            style={{ fontSize: fontSizes.find(s => s.id === selectedSize)?.size }}
          >
            Sample message text
          </p>
          <p 
            className="text-gray-600"
            style={{ fontSize: fontSizes.find(s => s.id === selectedSize)?.size }}
          >
            This is how your messages will appear with the selected font size. Make sure it's comfortable to read.
          </p>
        </div>
      </div>

      {/* Font Size Options */}
      <div className="space-y-3">
        {fontSizes.map((size) => (
          <button
            key={size.id}
            onClick={() => handleSizeChange(size.id)}
            className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
              selectedSize === size.id
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-white border border-gray-300 rounded-lg flex items-center justify-center">
                  <Type 
                    className="text-gray-600" 
                    style={{ fontSize: size.size, width: '1em', height: '1em' }}
                  />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{size.name}</h3>
                  <p className="text-sm text-gray-600">{size.description}</p>
                  <p className="text-xs text-gray-500">Font size: {size.size}</p>
                </div>
              </div>
              {selectedSize === size.id && (
                <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                  <Check className="w-4 h-4 text-white" />
                </div>
              )}
            </div>
          </button>
        ))}
      </div>

      {/* Accessibility Note */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <div className="flex items-start space-x-3">
          <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
            <Eye className="w-4 h-4 text-white" />
          </div>
          <div>
            <h4 className="font-medium text-blue-900 mb-1">Accessibility Tip</h4>
            <p className="text-sm text-blue-800">
              Larger text sizes can improve readability and reduce eye strain. This setting affects all text throughout the app.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FontSizeSettings;
