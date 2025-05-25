
import React, { useState } from 'react';
import { MessageSquare, Download, RefreshCw, Calendar, Users, TrendingUp, Clock } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

interface SummarizeChatScreenProps {
  isOpen: boolean;
  onClose: () => void;
  chatName: string;
}

interface ChatSummary {
  overview: string;
  keyTopics: string[];
  importantMessages: Array<{
    sender: string;
    message: string;
    time: string;
  }>;
  stats: {
    totalMessages: number;
    participants: number;
    timespan: string;
    mostActiveDay: string;
  };
  sentiment: 'positive' | 'neutral' | 'negative';
  actionItems: string[];
}

const SummarizeChatScreen: React.FC<SummarizeChatScreenProps> = ({ isOpen, onClose, chatName }) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [summaryPeriod, setSummaryPeriod] = useState<'week' | 'month' | 'all'>('week');
  const [summaryStyle, setSummaryStyle] = useState<'brief' | 'detailed' | 'bullet'>('brief');
  const [summary, setSummary] = useState<ChatSummary>({
    overview: "This conversation has been quite productive with discussions about project updates, meeting schedules, and collaborative work. The overall tone has been positive and professional.",
    keyTopics: ["Project Updates", "Meeting Planning", "File Sharing", "Deadlines", "Team Collaboration"],
    importantMessages: [
      { sender: "Sarah", message: "Project deadline moved to next Friday", time: "2 hours ago" },
      { sender: "You", message: "I'll have the presentation ready by Thursday", time: "1 hour ago" },
      { sender: "Sarah", message: "Perfect! Let's schedule a review meeting", time: "45 minutes ago" }
    ],
    stats: {
      totalMessages: 127,
      participants: 2,
      timespan: "Last 7 days",
      mostActiveDay: "Tuesday"
    },
    sentiment: 'positive',
    actionItems: [
      "Prepare presentation by Thursday",
      "Schedule review meeting",
      "Share final project files",
      "Update project timeline"
    ]
  });

  const generateSummary = async () => {
    setIsGenerating(true);
    
    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Generate new summary based on selected options
    const newSummary: ChatSummary = {
      ...summary,
      overview: `Generated ${summaryStyle} summary for ${summaryPeriod === 'all' ? 'entire conversation' : `last ${summaryPeriod}`}. The conversation shows active collaboration and clear communication patterns.`,
      stats: {
        ...summary.stats,
        timespan: summaryPeriod === 'week' ? 'Last 7 days' : summaryPeriod === 'month' ? 'Last 30 days' : 'All time'
      }
    };
    
    setSummary(newSummary);
    setIsGenerating(false);
    console.log('Chat summary generated for:', chatName, { period: summaryPeriod, style: summaryStyle });
  };

  const exportSummary = () => {
    const summaryText = `
Chat Summary: ${chatName}
Generated: ${new Date().toLocaleString()}
Period: ${summary.stats.timespan}

OVERVIEW:
${summary.overview}

KEY TOPICS:
${summary.keyTopics.map(topic => `• ${topic}`).join('\n')}

IMPORTANT MESSAGES:
${summary.importantMessages.map(msg => `${msg.sender}: ${msg.message} (${msg.time})`).join('\n')}

STATISTICS:
• Total Messages: ${summary.stats.totalMessages}
• Participants: ${summary.stats.participants}
• Most Active Day: ${summary.stats.mostActiveDay}

ACTION ITEMS:
${summary.actionItems.map(item => `• ${item}`).join('\n')}

SENTIMENT: ${summary.sentiment.toUpperCase()}
    `;

    const element = document.createElement('a');
    const file = new Blob([summaryText], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${chatName}-summary-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return 'text-green-600 bg-green-100';
      case 'negative': return 'text-red-600 bg-red-100';
      default: return 'text-yellow-600 bg-yellow-100';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-3">
            <MessageSquare className="w-6 h-6 text-teal-600" />
            <span>Chat Summary - {chatName}</span>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Summary Options */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-teal-50 rounded-lg">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Time Period</label>
              <select
                value={summaryPeriod}
                onChange={(e) => setSummaryPeriod(e.target.value as 'week' | 'month' | 'all')}
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              >
                <option value="week">Last Week</option>
                <option value="month">Last Month</option>
                <option value="all">All Time</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Summary Style</label>
              <select
                value={summaryStyle}
                onChange={(e) => setSummaryStyle(e.target.value as 'brief' | 'detailed' | 'bullet')}
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              >
                <option value="brief">Brief Overview</option>
                <option value="detailed">Detailed Analysis</option>
                <option value="bullet">Bullet Points</option>
              </select>
            </div>
          </div>

          {/* Generate Button */}
          <div className="flex space-x-3">
            <button
              onClick={generateSummary}
              disabled={isGenerating}
              className="flex items-center space-x-2 px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              <RefreshCw className={`w-5 h-5 ${isGenerating ? 'animate-spin' : ''}`} />
              <span>{isGenerating ? 'Generating...' : 'Generate Summary'}</span>
            </button>

            <button
              onClick={exportSummary}
              className="flex items-center space-x-2 px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
            >
              <Download className="w-5 h-5" />
              <span>Export</span>
            </button>
          </div>

          {/* Summary Results */}
          <div className="space-y-6">
            {/* Statistics Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="flex items-center space-x-2">
                  <MessageSquare className="w-5 h-5 text-blue-600" />
                  <span className="text-sm font-medium text-blue-900">Messages</span>
                </div>
                <p className="text-2xl font-bold text-blue-900 mt-1">{summary.stats.totalMessages}</p>
              </div>

              <div className="bg-purple-50 p-4 rounded-lg">
                <div className="flex items-center space-x-2">
                  <Users className="w-5 h-5 text-purple-600" />
                  <span className="text-sm font-medium text-purple-900">Participants</span>
                </div>
                <p className="text-2xl font-bold text-purple-900 mt-1">{summary.stats.participants}</p>
              </div>

              <div className="bg-green-50 p-4 rounded-lg">
                <div className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5 text-green-600" />
                  <span className="text-sm font-medium text-green-900">Most Active</span>
                </div>
                <p className="text-lg font-bold text-green-900 mt-1">{summary.stats.mostActiveDay}</p>
              </div>

              <div className="bg-orange-50 p-4 rounded-lg">
                <div className="flex items-center space-x-2">
                  <TrendingUp className="w-5 h-5 text-orange-600" />
                  <span className="text-sm font-medium text-orange-900">Sentiment</span>
                </div>
                <span className={`inline-block px-2 py-1 rounded-full text-sm font-medium mt-1 ${getSentimentColor(summary.sentiment)}`}>
                  {summary.sentiment}
                </span>
              </div>
            </div>

            {/* Overview */}
            <div className="bg-white p-6 border rounded-lg">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Overview</h3>
              <p className="text-gray-700 leading-relaxed">{summary.overview}</p>
            </div>

            {/* Key Topics */}
            <div className="bg-white p-6 border rounded-lg">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Key Topics</h3>
              <div className="flex flex-wrap gap-2">
                {summary.keyTopics.map((topic, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-teal-100 text-teal-800 rounded-full text-sm font-medium"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>

            {/* Important Messages */}
            <div className="bg-white p-6 border rounded-lg">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Important Messages</h3>
              <div className="space-y-3">
                {summary.importantMessages.map((msg, index) => (
                  <div key={index} className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium text-gray-900">{msg.sender}</span>
                      <span className="text-xs text-gray-500">{msg.time}</span>
                    </div>
                    <p className="text-gray-700 text-sm">{msg.message}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Items */}
            <div className="bg-white p-6 border rounded-lg">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Action Items</h3>
              <ul className="space-y-2">
                {summary.actionItems.map((item, index) => (
                  <li key={index} className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SummarizeChatScreen;
