
import React, { useState } from 'react';
import { Zap, Clock, MessageSquare, Globe, Bot, FileText } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { ScrollArea } from '../ui/scroll-area';
import AIScheduledMessage from './AIScheduledMessage';
import SmartDraftManager from './SmartDraftManager';
import RealTimeTranslation from './RealTimeTranslation';
import IntelligentAutoReplies from './IntelligentAutoReplies';
import ContextAwareReplies from './ContextAwareReplies';

const AIToolsTabs: React.FC = () => {
  const [activeTab, setActiveTab] = useState('replies');

  return (
    <div className="bg-gradient-to-r from-purple-50 to-blue-50 border-t border-gray-200">
      <div className="p-3 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <Zap className="w-4 h-4 text-purple-500" />
          <span className="text-sm font-semibold text-gray-700">AI Tools</span>
        </div>
      </div>
      
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="w-full justify-start h-auto p-1 bg-transparent">
          <TabsTrigger 
            value="replies" 
            className="flex items-center space-x-1 text-xs data-[state=active]:bg-white data-[state=active]:shadow-sm"
          >
            <MessageSquare className="w-3 h-3" />
            <span>Smart Replies</span>
          </TabsTrigger>
          <TabsTrigger 
            value="schedule" 
            className="flex items-center space-x-1 text-xs data-[state=active]:bg-white data-[state=active]:shadow-sm"
          >
            <Clock className="w-3 h-3" />
            <span>Schedule</span>
          </TabsTrigger>
          <TabsTrigger 
            value="drafts" 
            className="flex items-center space-x-1 text-xs data-[state=active]:bg-white data-[state=active]:shadow-sm"
          >
            <FileText className="w-3 h-3" />
            <span>Drafts</span>
          </TabsTrigger>
          <TabsTrigger 
            value="translate" 
            className="flex items-center space-x-1 text-xs data-[state=active]:bg-white data-[state=active]:shadow-sm"
          >
            <Globe className="w-3 h-3" />
            <span>Translate</span>
          </TabsTrigger>
          <TabsTrigger 
            value="auto" 
            className="flex items-center space-x-1 text-xs data-[state=active]:bg-white data-[state=active]:shadow-sm"
          >
            <Bot className="w-3 h-3" />
            <span>Auto Reply</span>
          </TabsTrigger>
        </TabsList>

        <ScrollArea className="h-48">
          <TabsContent value="replies" className="p-3 m-0">
            <ContextAwareReplies />
          </TabsContent>
          
          <TabsContent value="schedule" className="p-3 m-0">
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-gray-800">Schedule Message</h3>
              <div className="bg-white rounded-lg p-3 border border-gray-200">
                <textarea
                  placeholder="Type your message to schedule..."
                  className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none text-sm"
                  rows={2}
                />
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs text-gray-500">AI suggests: 9:00 AM (95% optimal)</span>
                  <AIScheduledMessage />
                </div>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="drafts" className="p-3 m-0">
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-gray-800">Smart Drafts</h3>
              <div className="space-y-2">
                <div className="bg-white rounded-lg p-3 border border-gray-200">
                  <p className="text-sm text-gray-700">Hey, are we still on for...</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs text-gray-500">Draft • 2h ago</span>
                    <SmartDraftManager />
                  </div>
                </div>
                <div className="bg-white rounded-lg p-3 border border-gray-200">
                  <p className="text-sm text-gray-700">Thanks for the meeting today...</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs text-gray-500">Draft • 1d ago</span>
                    <SmartDraftManager />
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="translate" className="p-3 m-0">
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-gray-800">Real-Time Translation</h3>
              <div className="bg-white rounded-lg p-3 border border-gray-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-gray-600">Auto-detect → English</span>
                  <RealTimeTranslation />
                </div>
                <p className="text-sm text-gray-700">Translation will appear here...</p>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="auto" className="p-3 m-0">
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-gray-800">Auto Replies</h3>
              <div className="space-y-2">
                <div className="bg-white rounded-lg p-3 border border-gray-200 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-800">In a meeting</p>
                    <p className="text-xs text-gray-500">Auto-reply when busy</p>
                  </div>
                  <IntelligentAutoReplies />
                </div>
                <div className="bg-white rounded-lg p-3 border border-gray-200 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-800">Out of office</p>
                    <p className="text-xs text-gray-500">Vacation mode</p>
                  </div>
                  <IntelligentAutoReplies />
                </div>
              </div>
            </div>
          </TabsContent>
        </ScrollArea>
      </Tabs>
    </div>
  );
};

export default AIToolsTabs;
