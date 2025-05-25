
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Clock, Calendar, Send } from 'lucide-react';
import { Chat } from '../../types/Message';

interface ScheduleMessageScreenProps {
  isOpen: boolean;
  onClose: () => void;
  chat: Chat;
}

const ScheduleMessageScreen: React.FC<ScheduleMessageScreenProps> = ({ isOpen, onClose, chat }) => {
  const [message, setMessage] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');

  const quickScheduleOptions = [
    { label: 'In 1 hour', value: new Date(Date.now() + 60 * 60 * 1000) },
    { label: 'Tomorrow 9 AM', value: new Date(Date.now() + 24 * 60 * 60 * 1000) },
    { label: 'Next Monday', value: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) },
  ];

  const handleSchedule = () => {
    if (message && (selectedDate || selectedTime)) {
      console.log('Scheduling message:', { message, date: selectedDate, time: selectedTime });
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md max-h-[80vh] flex flex-col">
        <DialogHeader className="flex-shrink-0">
          <DialogTitle className="flex items-center space-x-2">
            <Clock className="w-5 h-5 text-green-600" />
            <span>Schedule Message</span>
          </DialogTitle>
        </DialogHeader>
        
        <div className="flex-1 overflow-y-auto space-y-4">
          <div className="text-sm text-gray-600">
            Schedule a message to send to <span className="font-medium">{chat.name}</span>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type your message..."
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
              rows={3}
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Quick Schedule</label>
            <div className="space-y-2">
              {quickScheduleOptions.map((option, index) => (
                <button
                  key={index}
                  className="w-full text-left p-3 border border-gray-200 rounded-lg hover:border-green-300 hover:bg-green-50 transition-colors"
                >
                  <div className="font-medium">{option.label}</div>
                  <div className="text-sm text-gray-500">{option.value.toLocaleString()}</div>
                </button>
              ))}
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Time</label>
              <input
                type="time"
                value={selectedTime}
                onChange={(e) => setSelectedTime(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>
        
        <div className="flex-shrink-0 flex space-x-3 pt-4 border-t">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSchedule}
            disabled={!message}
            className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
          >
            <Calendar className="w-4 h-4" />
            <span>Schedule</span>
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ScheduleMessageScreen;
