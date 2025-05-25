
import React, { useState } from 'react';
import { MessageSquare, Download, RefreshCw, Calendar, TrendingUp, Users } from 'lucide-react';
import CompactBottomSheet from '../CompactBottomSheet';

interface SummarizeChatScreenProps {
  isOpen: boolean;
  onClose: () => void;
  chatName: string;
}

const SummarizeChatScreen: React.FC<SummarizeChatScreenProps> = ({ isOpen, onClose, chatName }) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [timeRange, setTimeRange] = useState('7days');
  const [summaryType, setSummaryType] = useState('overview');
  const [summary, setSummary] = useState({
    overview: 'Recent conversations have focused on project planning and coordination. Key topics include deadline discussions, resource allocation, and task assignments.',
    keyPoints: [
      'Project deadline moved to next Friday',
      'Budget approval still pending',
      'Team meeting scheduled for Tuesday',
      'Design mockups need final review'
    ],
    stats: {
      totalMessages: 127,
      participants: 3,
      mostActiveDay: 'Tuesday',
      avgResponseTime: '12 minutes'
    }
  });

  const generateSummary = async () => {
    setIsGenerating(true);
    // Simulate AI processing
    setTimeout(() => {
      console.log(`Generating ${summaryType} summary for ${timeRange} in chat: ${chatName}`);
      setIsGenerating(false);
    }, 2000);
  };

  const exportSummary = () => {
    const summaryData = {
      chatName,
      timeRange,
      summaryType,
      generatedAt: new Date().toISOString(),
      summary
    };
    
    const element = document.createElement('a');
    const file = new Blob([JSON.stringify(summaryData, null, 2)], { type: 'application/json' });
    element.href = URL.createObjectURL(file);
    element.download = `${chatName}-summary-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <CompactBottomSheet isOpen={isOpen} onClose={onClose} title={`Chat Summary - ${chatName}`} height="lg">
      <div className="p-4 space-y-4">
        {/* Controls */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-2">Time Range</label>
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            >
              <option value="1day">Last 24 hours</option>
              <option value="7days">Last week</option>
              <option value="30days">Last month</option>
              <option value="all">All time</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-2">Summary Type</label>
            <select
              value={summaryType}
              onChange={(e) => setSummaryType(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            >
              <option value="overview">Overview</option>
              <option value="detailed">Detailed</option>
              <option value="keypoints">Key Points</option>
              <option value="action">Action Items</option>
            </select>
          </div>
        </div>

        {/* Generate Button */}
        <button
          onClick={generateSummary}
          disabled={isGenerating}
          className="w-full flex items-center justify-center space-x-2 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
        >
          {isGenerating ? (
            <RefreshCw className="w-4 h-4 animate-spin" />
          ) : (
            <MessageSquare className="w-4 h-4" />
          )}
          <span>{isGenerating ? 'Generating...' : 'Generate Summary'}</span>
        </button>

        {/* Summary Content */}
        <div className="space-y-4">
          {/* Stats Cards */}
          <div className="grid grid-cols-2 gap-2">
            <div className="p-3 bg-blue-50 rounded-lg text-center">
              <p className="text-lg font-bold text-blue-600">{summary.stats.totalMessages}</p>
              <p className="text-xs text-blue-800">Messages</p>
            </div>
            <div className="p-3 bg-green-50 rounded-lg text-center">
              <p className="text-lg font-bold text-green-600">{summary.stats.avgResponseTime}</p>
              <p className="text-xs text-green-800">Avg Response</p>
            </div>
          </div>

          {/* Overview */}
          <div className="space-y-3">
            <h4 className="text-sm font-medium text-gray-900 flex items-center space-x-2">
              <TrendingUp className="w-4 h-4" />
              <span>Summary</span>
            </h4>
            <div className="p-3 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-700">{summary.overview}</p>
            </div>
          </div>

          {/* Key Points */}
          <div className="space-y-3">
            <h4 className="text-sm font-medium text-gray-900">Key Points</h4>
            <div className="space-y-2 max-h-32 overflow-y-auto">
              {summary.keyPoints.map((point, index) => (
                <div key={index} className="flex items-start space-x-2 p-2 bg-yellow-50 rounded-lg">
                  <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full mt-2 flex-shrink-0" />
                  <p className="text-sm text-gray-700">{point}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Export Button */}
          <button
            onClick={exportSummary}
            className="w-full flex items-center justify-center space-x-2 py-2 border border-teal-600 text-teal-600 rounded-lg hover:bg-teal-50 transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Export Summary</span>
          </button>
        </div>
      </div>
    </CompactBottomSheet>
  );
};

export default SummarizeChatScreen;
