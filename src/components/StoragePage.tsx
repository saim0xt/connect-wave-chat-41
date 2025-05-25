
import React, { useState } from 'react';
import { ArrowLeft, HardDrive, Image, Video, FileText, Music, Download, Trash2, BarChart3 } from 'lucide-react';

interface StoragePageProps {
  onBack: () => void;
}

const StoragePage: React.FC<StoragePageProps> = ({ onBack }) => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const storageData = [
    { type: 'photos', label: 'Photos', icon: Image, size: '2.3 GB', count: 1247, color: 'text-blue-600' },
    { type: 'videos', label: 'Videos', icon: Video, size: '1.8 GB', count: 89, color: 'text-purple-600' },
    { type: 'documents', label: 'Documents', icon: FileText, size: '245 MB', count: 156, color: 'text-green-600' },
    { type: 'audio', label: 'Audio', icon: Music, size: '567 MB', count: 234, color: 'text-orange-600' }
  ];

  const totalSize = '4.9 GB';
  const availableSpace = '15.1 GB';

  return (
    <div className="h-full bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-100 overflow-y-auto animate-fade-in">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 text-white p-6 relative overflow-hidden">
        <div className="relative z-10">
          <button 
            onClick={onBack}
            className="flex items-center text-white/90 hover:text-white mb-4 transition-all duration-300 hover:scale-105 group"
          >
            <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform duration-300" />
            <span className="font-medium">Back to Settings</span>
          </button>
          <div className="animate-fade-in">
            <h1 className="text-3xl font-bold mb-2 flex items-center">
              <HardDrive className="w-8 h-8 mr-3" />
              Storage Management
            </h1>
            <p className="text-white/90 text-lg">Manage your local storage and media files</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-6">
        {/* Storage Overview */}
        <div className="bg-white rounded-2xl p-6 shadow-lg animate-fade-in">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <BarChart3 className="w-6 h-6 text-blue-600 mr-2" />
            Storage Overview
          </h2>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Used Space</span>
              <span className="font-bold text-blue-600">{totalSize}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Available Space</span>
              <span className="font-bold text-green-600">{availableSpace}</span>
            </div>
            
            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
              <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-4 rounded-full transition-all duration-1000 animate-pulse" style={{ width: '24.5%' }}></div>
            </div>
            <p className="text-sm text-gray-500 text-center">24.5% of total storage used</p>
          </div>
        </div>

        {/* Storage Categories */}
        <div className="bg-white rounded-2xl p-6 shadow-lg animate-fade-in">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Storage by Category</h2>
          
          <div className="space-y-3">
            {storageData.map((category) => (
              <button
                key={category.type}
                onClick={() => setSelectedCategory(category.type === selectedCategory ? null : category.type)}
                className="w-full p-4 rounded-xl border-2 border-gray-100 hover:border-blue-200 transition-all duration-300 hover:scale-105 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-r from-blue-100 to-purple-100 flex items-center justify-center`}>
                      <category.icon className={`w-6 h-6 ${category.color}`} />
                    </div>
                    <div className="text-left">
                      <h3 className="font-semibold text-gray-900">{category.label}</h3>
                      <p className="text-sm text-gray-600">{category.count} files</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900">{category.size}</p>
                  </div>
                </div>
                
                {selectedCategory === category.type && (
                  <div className="mt-4 pt-4 border-t border-gray-200 animate-fade-in">
                    <div className="flex space-x-3">
                      <button className="flex-1 bg-blue-50 text-blue-600 py-2 px-4 rounded-lg font-medium hover:bg-blue-100 transition-colors flex items-center justify-center space-x-2">
                        <Download className="w-4 h-4" />
                        <span>Export</span>
                      </button>
                      <button className="flex-1 bg-red-50 text-red-600 py-2 px-4 rounded-lg font-medium hover:bg-red-100 transition-colors flex items-center justify-center space-x-2">
                        <Trash2 className="w-4 h-4" />
                        <span>Clear</span>
                      </button>
                    </div>
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Auto-cleanup Settings */}
        <div className="bg-white rounded-2xl p-6 shadow-lg animate-fade-in">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Auto-cleanup Settings</h2>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div>
                <h3 className="font-semibold text-gray-900">Auto-delete old media</h3>
                <p className="text-sm text-gray-600">Remove media older than 6 months</p>
              </div>
              <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-blue-500 transition-colors">
                <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-6" />
              </button>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div>
                <h3 className="font-semibold text-gray-900">Compress media</h3>
                <p className="text-sm text-gray-600">Automatically compress large files</p>
              </div>
              <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-gray-300 transition-colors">
                <span className="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-1" />
              </button>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3 animate-fade-in">
          <button className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-4 rounded-xl font-semibold hover:shadow-xl transition-all duration-300 hover:scale-105">
            Optimize Storage Now
          </button>
          <button className="w-full bg-gradient-to-r from-red-500 to-pink-500 text-white px-6 py-4 rounded-xl font-semibold hover:shadow-xl transition-all duration-300 hover:scale-105">
            Clear All Cache
          </button>
        </div>
      </div>
    </div>
  );
};

export default StoragePage;
