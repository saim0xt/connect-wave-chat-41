
import React, { useState } from 'react';
import { ArrowLeft, Clock, Calendar, Send, Plus, Trash2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

interface ScheduleSendScreenProps {
  isOpen: boolean;
  onClose: () => void;
  chatName: string;
}

interface ScheduledMessage {
  id: string;
  message: string;
  scheduledTime: Date;
  status: 'pending' | 'sent' | 'failed';
}

const ScheduleSendScreen: React.FC<ScheduleSendScreenProps> = ({ isOpen, onClose, chatName }) => {
  const [message, setMessage] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [scheduledMessages, setScheduledMessages] = useState<ScheduledMessage[]>([
    {
      id: '1',
      message: 'Happy Birthday! 🎉',
      scheduledTime: new Date(Date.now() + 24 * 60 * 60 * 1000),
      status: 'pending'
    }
  ]);

  const handleScheduleMessage = () => {
    if (!message.trim() || !selectedDate || !selectedTime) return;

    const scheduledTime = new Date(`${selectedDate}T${selectedTime}`);
    const newScheduledMessage: ScheduledMessage = {
      id: Date.now().toString(),
      message: message.trim(),
      scheduledTime,
      status: 'pending'
    };

    setScheduledMessages(prev => [...prev, newScheduledMessage]);
    setMessage('');
    setSelectedDate('');
    setSelectedTime('');
    
    console.log('Message scheduled for:', scheduledTime.toLocaleString());
  };

  const deleteScheduledMessage = (id: string) => {
    setScheduledMessages(prev => prev.filter(msg => msg.id !== id));
  };

  const quickScheduleOptions = [
    { label: 'In 1 hour', minutes: 60 },
    { label: 'Tomorrow 9 AM', getTime: () => {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      tomorrow.setHours(9, 0, 0, 0);
      return tomorrow;
    }},
    { label: 'Next Monday 9 AM', getTime: () => {
      const nextMonday = new Date();
      const daysUntilMonday = (8 - nextMonday.getDay()) % 7;
      nextMonday.setDate(nextMonday.getDate() + daysUntilMonday);
      nextMonday.setHours(9, 0, 0, 0);
      return nextMonday;
    }}
  ];

  const handleQuickSchedule = (option: any) => {
    const scheduledTime = option.getTime ? option.getTime() : new Date(Date.now() + option.minutes * 60 * 1000);
    
    if (!message.trim()) return;

    const newScheduledMessage: ScheduledMessage = {
      id: Date.now().toString(),
      message: message.trim(),
      scheduledTime,
      status: 'pending'
    };

    setScheduledMessages(prev => [...prev, newScheduledMessage]);
    setMessage('');
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-3">
            <Clock className="w-6 h-6 text-purple-600" />
            <span>Schedule Send - {chatName}</span>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Message Input */}
          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-700">Message</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type your message to schedule..."
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
              rows={3}
            />
          </div>

          {/* Quick Schedule Options */}
          {message.trim() && (
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Quick Schedule</label>
              <div className="flex flex-wrap gap-2">
                {quickScheduleOptions.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuickSchedule(option)}
                    className="px-3 py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors text-sm"
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Custom Date & Time */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Date</label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Time</label>
              <input
                type="time"
                value={selectedTime}
                onChange={(e) => setSelectedTime(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Schedule Button */}
          <button
            onClick={handleScheduleMessage}
            disabled={!message.trim() || !selectedDate || !selectedTime}
            className="w-full flex items-center justify-center space-x-2 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            <Plus className="w-5 h-5" />
            <span>Schedule Message</span>
          </button>

          {/* Scheduled Messages List */}
          {scheduledMessages.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-gray-900">Scheduled Messages</h3>
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {scheduledMessages.map((scheduledMsg) => (
                  <div key={scheduledMsg.id} className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="text-sm text-gray-900 mb-2">{scheduledMsg.message}</p>
                        <div className="flex items-center space-x-4 text-xs text-gray-500">
                          <span className="flex items-center space-x-1">
                            <Calendar className="w-3 h-3" />
                            <span>{scheduledMsg.scheduledTime.toLocaleDateString()}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <Clock className="w-3 h-3" />
                            <span>{scheduledMsg.scheduledTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                          </span>
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            scheduledMsg.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                            scheduledMsg.status === 'sent' ? 'bg-green-100 text-green-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {scheduledMsg.status}
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={() => deleteScheduledMessage(scheduledMsg.id)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ScheduleSendScreen;
