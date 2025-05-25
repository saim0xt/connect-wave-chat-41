
import React from 'react';
import { Zap } from 'lucide-react';
import AIScheduledMessage from './AIScheduledMessage';
import SmartDraftManager from './SmartDraftManager';
import RealTimeTranslation from './RealTimeTranslation';
import IntelligentAutoReplies from './IntelligentAutoReplies';

const AIFeaturesHub: React.FC = () => {
  return (
    <div className="flex items-center space-x-2 p-3 bg-gradient-to-r from-purple-50 to-blue-50 border-t border-gray-200">
      <div className="flex items-center space-x-2 mr-3">
        <Zap className="w-4 h-4 text-purple-500" />
        <span className="text-sm font-semibold text-gray-700">AI Tools</span>
      </div>
      
      <div className="flex items-center space-x-2">
        <AIScheduledMessage />
        <SmartDraftManager />
        <RealTimeTranslation />
        <IntelligentAutoReplies />
      </div>
    </div>
  );
};

export default AIFeaturesHub;
