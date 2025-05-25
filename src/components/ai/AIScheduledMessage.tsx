
import React, { useState } from 'react';
import { Clock, Calendar, Send, Zap, User, Globe } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Badge } from '../ui/badge';

const AIScheduledMessage: React.FC = () => {
  const [message, setMessage] = useState('');
  const [showScheduleDialog, setShowScheduleDialog] = useState(false);
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [aiSuggestions, setAiSuggestions] = useState([
    { time: '9:00 AM', reason: 'Optimal engagement time based on recipient activity', confidence: 95 },
    { time: '2:30 PM', reason: 'Low activity period - message may get more attention', confidence: 88 },
    { time: '6:45 PM', reason: 'Evening check-in time for this contact', confidence: 92 }
  ]);

  const handleSchedule = () => {
    console.log('Scheduling message:', { message, time: selectedTime });
    setShowScheduleDialog(false);
    setMessage('');
    setSelectedTime('');
  };

  return (
    <Dialog open={showScheduleDialog} onOpenChange={setShowScheduleDialog}>
      <DialogTrigger asChild>
        <button className="p-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg hover:shadow-lg transition-all duration-200">
          <Clock className="w-5 h-5" />
        </button>
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Zap className="w-5 h-5 text-purple-500" />
            <span>AI Schedule Message</span>
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          {/* Message Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type your message..."
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
              rows={3}
            />
          </div>

          {/* AI Suggestions */}
          <div>
            <div className="flex items-center space-x-2 mb-3">
              <Zap className="w-4 h-4 text-purple-500" />
              <h3 className="text-sm font-semibold text-gray-800">AI Optimal Times</h3>
            </div>
            <div className="space-y-2">
              {aiSuggestions.map((suggestion, index) => (
                <div
                  key={index}
                  onClick={() => setSelectedTime(suggestion.time)}
                  className={`p-3 border rounded-lg cursor-pointer transition-all duration-200 ${
                    selectedTime === suggestion.time
                      ? 'border-purple-500 bg-purple-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium text-gray-800">{suggestion.time}</span>
                    <Badge variant="outline" className="text-xs">
                      {suggestion.confidence}% confidence
                    </Badge>
                  </div>
                  <p className="text-xs text-gray-600">{suggestion.reason}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Custom Time */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Custom Time</label>
            <div className="flex space-x-2">
              <input
                type="date"
                className="flex-1 p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <input
                type="time"
                className="flex-1 p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>

          {/* Schedule Button */}
          <button
            onClick={handleSchedule}
            disabled={!message || !selectedTime}
            className="w-full py-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg font-medium hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            <Send className="w-4 h-4" />
            <span>Schedule Message</span>
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AIScheduledMessage;
