
import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Bell } from 'lucide-react';
import { ScrollArea } from './ui/scroll-area';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';

interface CompactGroupEventSchedulerProps {
  isOpen: boolean;
  onClose: () => void;
  groupName: string;
  onCreateEvent: (event: any) => void;
}

const CompactGroupEventScheduler: React.FC<CompactGroupEventSchedulerProps> = ({ 
  isOpen, 
  onClose, 
  groupName, 
  onCreateEvent 
}) => {
  const [eventData, setEventData] = useState({
    title: '',
    date: '',
    time: '',
    location: '',
    reminderTime: '15',
    allowRSVP: true
  });

  const handleCreateEvent = () => {
    if (!eventData.title || !eventData.date || !eventData.time) return;

    const event = {
      id: Date.now().toString(),
      title: eventData.title,
      dateTime: new Date(`${eventData.date}T${eventData.time}`),
      location: eventData.location,
      reminderTime: parseInt(eventData.reminderTime),
      allowRSVP: eventData.allowRSVP,
      createdBy: 'You',
      createdAt: new Date(),
      rsvp: { going: [], notGoing: [], maybe: [] }
    };

    onCreateEvent(event);
    setEventData({
      title: '',
      date: '',
      time: '',
      location: '',
      reminderTime: '15',
      allowRSVP: true
    });
    onClose();
    console.log('Group event created:', event);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="w-[95vw] max-w-md max-h-[90vh] mx-auto my-auto overflow-hidden">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2 text-base">
            <Calendar className="w-4 h-4 text-blue-600" />
            <span>Create Event</span>
          </DialogTitle>
          <p className="text-xs text-gray-500">Schedule for {groupName}</p>
        </DialogHeader>

        <ScrollArea className="max-h-[60vh] mt-2">
          <div className="space-y-3 pr-2">
            <div>
              <input
                type="text"
                value={eventData.title}
                onChange={(e) => setEventData(prev => ({ ...prev, title: e.target.value }))}
                placeholder="Event title"
                className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <input
                type="date"
                value={eventData.date}
                onChange={(e) => setEventData(prev => ({ ...prev, date: e.target.value }))}
                min={new Date().toISOString().split('T')[0]}
                className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="time"
                value={eventData.time}
                onChange={(e) => setEventData(prev => ({ ...prev, time: e.target.value }))}
                className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="relative">
              <MapPin className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={eventData.location}
                onChange={(e) => setEventData(prev => ({ ...prev, location: e.target.value }))}
                placeholder="Location (optional)"
                className="w-full pl-10 pr-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="relative">
              <Bell className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
              <select
                value={eventData.reminderTime}
                onChange={(e) => setEventData(prev => ({ ...prev, reminderTime: e.target.value }))}
                className="w-full pl-10 pr-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="5">5 min before</option>
                <option value="15">15 min before</option>
                <option value="30">30 min before</option>
                <option value="60">1 hour before</option>
                <option value="1440">1 day before</option>
              </select>
            </div>

            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="allowRSVP"
                checked={eventData.allowRSVP}
                onChange={(e) => setEventData(prev => ({ ...prev, allowRSVP: e.target.checked }))}
                className="rounded"
              />
              <label htmlFor="allowRSVP" className="text-sm text-gray-700">
                Allow RSVP responses
              </label>
            </div>
          </div>
        </ScrollArea>

        <div className="flex flex-col sm:flex-row justify-end gap-2 mt-3 pt-3 border-t">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors text-sm"
          >
            Cancel
          </button>
          <button
            onClick={handleCreateEvent}
            disabled={!eventData.title || !eventData.date || !eventData.time}
            className="w-full sm:w-auto px-3 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all text-sm"
          >
            Create Event
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CompactGroupEventScheduler;
