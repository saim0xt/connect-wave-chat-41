
import React from 'react';
import { Zap } from 'lucide-react';

const AIFeaturesHub: React.FC = () => {
  return (
    <div className="flex items-center justify-center p-2 bg-gradient-to-r from-purple-50 to-blue-50 border-t border-gray-200">
      <div className="flex items-center space-x-2">
        <Zap className="w-3 h-3 text-purple-500" />
        <span className="text-xs font-medium text-gray-600">AI-Powered Features Available</span>
      </div>
    </div>
  );
};

export default AIFeaturesHub;
