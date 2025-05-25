
import React, { useState } from 'react';
import { Clock, Send, Calendar, X, Plus, Trash2 } from 'lucide-react';
import CompactBottomSheet from '../CompactBottomSheet';

interface ScheduleSendScreenProps {
  isOpen: boolean;
  onClose: () => void;
  chatName: string;
}

const ScheduleSendScreen: React.FC<ScheduleSendScreenProps> = ({ isOpen, onClose, chatName }) => {
  const [message, setMessage] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [scheduledMessages, setScheduledMessages] = useState([
    { id: 1, message: 'Happy Birthday! 🎉', date: '2024-12-25', time: '09:00', status: 'pending' },
    { id: 2, message: 'Meeting reminder', date: '2024-12-20', time: '14:30', status: 'sent' }
  ]);

  const handleSchedule = () => {
    if (!message.trim() || !selectedDate || !selectedTime) return;
    
    const newMessage = {
      id: Date.now(),
      message: message.trim(),
      date: selectedDate,
      time: selectedTime,
      status: 'pending'
    };
    
    setScheduledMessages([...scheduledMessages, newMessage]);
    setMessage('');
    setSelectedDate('');
    setSelectedTime('');
    console.log('Message scheduled:', newMessage);
  };

  const deleteScheduledMessage = (id: number) => {
    setScheduledMessages(scheduledMessages.filter(msg => msg.id !== id));
  };

  return (
    <CompactBottomSheet isOpen={isOpen} onClose={onClose} title={`Schedule Send - ${chatName}`} height="lg">
      <div className="p-4 space-y-4">
        {/* Message Input */}
        <div className="space-y-3">
          <label className="text-sm font-medium text-gray-700">Message</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Type your message..."
            className="w-full p-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            rows={3}
          />
        </div>

        {/* Date and Time */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-2">Date</label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-2">Time</label>
            <input
              type="time"
              value={selectedTime}
              onChange={(e) => setSelectedTime(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Schedule Button */}
        <button
          onClick={handleSchedule}
          disabled={!message.trim() || !selectedDate || !selectedTime}
          className="w-full flex items-center justify-center space-x-2 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
        >
          <Clock className="w-4 h-4" />
          <span>Schedule Message</span>
        </button>

        {/* Scheduled Messages */}
        <div className="space-y-3">
          <h3 className="text-sm font-medium text-gray-700">Scheduled Messages</h3>
          <div className="space-y-2 max-h-40 overflow-y-auto">
            {scheduledMessages.map((msg) => (
              <div key={msg.id} className="p-3 bg-gray-50 rounded-lg">
                <div className="flex justify-between items-start">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900 truncate">{msg.message}</p>
                    <p className="text-xs text-gray-500">{msg.date} at {msg.time}</p>
                  </div>
                  <div className="flex items-center space-x-2 ml-2">
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      msg.status === 'sent' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {msg.status}
                    </span>
                    {msg.status === 'pending' && (
                      <button
                        onClick={() => deleteScheduledMessage(msg.id)}
                        className="p-1 text-red-500 hover:bg-red-50 rounded"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </CompactBottomSheet>
  );
};

export default ScheduleSendScreen;
