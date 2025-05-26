
import React, { useState, useRef, useEffect } from 'react';
import { RotateCw, Crop, Palette, Type, Send, X, Download } from 'lucide-react';

interface PhotoEditorProps {
  imageUrl: string;
  onSave: (editedImageBlob: Blob) => void;
  onCancel: () => void;
}

const PhotoEditor: React.FC<PhotoEditorProps> = ({ imageUrl, onSave, onCancel }) => {
  const [activeTab, setActiveTab] = useState('filters');
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [saturation, setSaturation] = useState(100);
  const [rotation, setRotation] = useState(0);
  const [selectedFilter, setSelectedFilter] = useState('none');
  const [textAnnotations, setTextAnnotations] = useState<Array<{id: string, text: string, x: number, y: number}>>([]);
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  const filters = [
    { id: 'none', name: 'Original', filter: '' },
    { id: 'sepia', name: 'Sepia', filter: 'sepia(100%)' },
    { id: 'grayscale', name: 'B&W', filter: 'grayscale(100%)' },
    { id: 'vintage', name: 'Vintage', filter: 'sepia(50%) contrast(120%) brightness(110%)' },
    { id: 'warm', name: 'Warm', filter: 'hue-rotate(15deg) saturate(120%)' },
    { id: 'cool', name: 'Cool', filter: 'hue-rotate(-15deg) saturate(110%)' },
  ];

  useEffect(() => {
    if (imageRef.current) {
      imageRef.current.src = imageUrl;
    }
  }, [imageUrl]);

  const applyFilters = () => {
    const canvas = canvasRef.current;
    const img = imageRef.current;
    if (!canvas || !img) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;

    // Apply transformations
    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate((rotation * Math.PI) / 180);
    ctx.filter = `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%) ${filters.find(f => f.id === selectedFilter)?.filter || ''}`;
    ctx.drawImage(img, -canvas.width / 2, -canvas.height / 2);
    ctx.restore();

    // Draw text annotations
    textAnnotations.forEach(annotation => {
      ctx.font = '24px Arial';
      ctx.fillStyle = '#fff';
      ctx.strokeStyle = '#000';
      ctx.lineWidth = 2;
      ctx.strokeText(annotation.text, annotation.x, annotation.y);
      ctx.fillText(annotation.text, annotation.x, annotation.y);
    });
  };

  useEffect(() => {
    applyFilters();
  }, [brightness, contrast, saturation, rotation, selectedFilter, textAnnotations]);

  const handleSave = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.toBlob((blob) => {
      if (blob) {
        onSave(blob);
      }
    }, 'image/jpeg', 0.9);
  };

  const addTextAnnotation = () => {
    const text = prompt('Enter text:');
    if (text) {
      setTextAnnotations(prev => [...prev, {
        id: Date.now().toString(),
        text,
        x: 50,
        y: 50
      }]);
    }
  };

  const tabs = [
    { id: 'filters', label: 'Filters', icon: Palette },
    { id: 'adjust', label: 'Adjust', icon: RotateCw },
    { id: 'text', label: 'Text', icon: Type },
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 flex flex-col z-50">
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-black text-white">
        <button onClick={onCancel} className="p-2 hover:bg-gray-700 rounded-full">
          <X className="w-6 h-6" />
        </button>
        <h3 className="text-lg font-semibold">Edit Photo</h3>
        <button onClick={handleSave} className="p-2 hover:bg-gray-700 rounded-full">
          <Send className="w-6 h-6" />
        </button>
      </div>

      {/* Image Preview */}
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="relative max-w-full max-h-full">
          <img
            ref={imageRef}
            src={imageUrl}
            alt="Edit preview"
            className="max-w-full max-h-full object-contain"
            style={{
              filter: `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%) ${filters.find(f => f.id === selectedFilter)?.filter || ''}`,
              transform: `rotate(${rotation}deg)`
            }}
          />
          <canvas ref={canvasRef} className="hidden" />
        </div>
      </div>

      {/* Tools Tabs */}
      <div className="bg-gray-900 text-white">
        <div className="flex justify-center border-b border-gray-700">
          {tabs.map((tab) => {
            const IconComponent = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-6 py-3 transition-colors ${
                  activeTab === tab.id
                    ? 'text-blue-400 border-b-2 border-blue-400'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                <IconComponent className="w-5 h-5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tool Content */}
        <div className="p-4">
          {activeTab === 'filters' && (
            <div className="flex space-x-2 overflow-x-auto">
              {filters.map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setSelectedFilter(filter.id)}
                  className={`flex-shrink-0 w-16 h-16 rounded-lg border-2 overflow-hidden ${
                    selectedFilter === filter.id
                      ? 'border-blue-400'
                      : 'border-gray-600'
                  }`}
                >
                  <img
                    src={imageUrl}
                    alt={filter.name}
                    className="w-full h-full object-cover"
                    style={{ filter: filter.filter }}
                  />
                  <div className="text-xs mt-1">{filter.name}</div>
                </button>
              ))}
            </div>
          )}

          {activeTab === 'adjust' && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Brightness</label>
                <input
                  type="range"
                  min="50"
                  max="150"
                  value={brightness}
                  onChange={(e) => setBrightness(Number(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Contrast</label>
                <input
                  type="range"
                  min="50"
                  max="150"
                  value={contrast}
                  onChange={(e) => setContrast(Number(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Saturation</label>
                <input
                  type="range"
                  min="0"
                  max="200"
                  value={saturation}
                  onChange={(e) => setSaturation(Number(e.target.value))}
                  className="w-full"
                />
              </div>
              <div className="flex items-center space-x-4">
                <span>Rotation</span>
                <button
                  onClick={() => setRotation(prev => prev + 90)}
                  className="p-2 bg-gray-700 rounded-lg hover:bg-gray-600"
                >
                  <RotateCw className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}

          {activeTab === 'text' && (
            <div className="space-y-4">
              <button
                onClick={addTextAnnotation}
                className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Add Text
              </button>
              {textAnnotations.length > 0 && (
                <div className="space-y-2">
                  <p className="text-sm text-gray-400">Text annotations:</p>
                  {textAnnotations.map((annotation) => (
                    <div key={annotation.id} className="flex items-center justify-between p-2 bg-gray-800 rounded">
                      <span>{annotation.text}</span>
                      <button
                        onClick={() => setTextAnnotations(prev => prev.filter(a => a.id !== annotation.id))}
                        className="text-red-400 hover:text-red-300"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PhotoEditor;
