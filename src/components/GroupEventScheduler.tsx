
import React, { useState } from 'react';
import { Calendar, Clock, Users, MapPin, Bell, X } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';

interface GroupEventSchedulerProps {
  isOpen: boolean;
  onClose: () => void;
  groupName: string;
  onCreateEvent: (event: any) => void;
}

const GroupEventScheduler: React.FC<GroupEventSchedulerProps> = ({ 
  isOpen, 
  onClose, 
  groupName, 
  onCreateEvent 
}) => {
  const [eventData, setEventData] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    location: '',
    reminderTime: '15', // minutes before
    allowRSVP: true
  });

  const handleCreateEvent = () => {
    if (!eventData.title || !eventData.date || !eventData.time) return;

    const event = {
      id: Date.now().toString(),
      title: eventData.title,
      description: eventData.description,
      dateTime: new Date(`${eventData.date}T${eventData.time}`),
      location: eventData.location,
      reminderTime: parseInt(eventData.reminderTime),
      allowRSVP: eventData.allowRSVP,
      createdBy: 'You',
      createdAt: new Date(),
      rsvp: {
        going: [],
        notGoing: [],
        maybe: []
      }
    };

    onCreateEvent(event);
    setEventData({
      title: '',
      description: '',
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
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Calendar className="w-5 h-5 text-blue-600" />
            <span>Create Group Event</span>
          </DialogTitle>
          <p className="text-sm text-gray-500">Schedule an event for {groupName}</p>
        </DialogHeader>

        <div className="space-y-4 mt-4">
          {/* Event Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Event Title *
            </label>
            <input
              type="text"
              value={eventData.title}
              onChange={(e) => setEventData(prev => ({ ...prev, title: e.target.value }))}
              placeholder="Weekly team meeting"
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              value={eventData.description}
              onChange={(e) => setEventData(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Additional details about the event"
              rows={3}
              className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Date and Time */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Date *
              </label>
              <input
                type="date"
                value={eventData.date}
                onChange={(e) => setEventData(prev => ({ ...prev, date: e.target.value }))}
                min={new Date().toISOString().split('T')[0]}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Time *
              </label>
              <input
                type="time"
                value={eventData.time}
                onChange={(e) => setEventData(prev => ({ ...prev, time: e.target.value }))}
                className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Location
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={eventData.location}
                onChange={(e) => setEventData(prev => ({ ...prev, location: e.target.value }))}
                placeholder="Meeting room, address, or online link"
                className="w-full pl-10 pr-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Reminder */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Reminder
            </label>
            <div className="relative">
              <Bell className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
              <select
                value={eventData.reminderTime}
                onChange={(e) => setEventData(prev => ({ ...prev, reminderTime: e.target.value }))}
                className="w-full pl-10 pr-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="5">5 minutes before</option>
                <option value="15">15 minutes before</option>
                <option value="30">30 minutes before</option>
                <option value="60">1 hour before</option>
                <option value="1440">1 day before</option>
              </select>
            </div>
          </div>

          {/* RSVP Option */}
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

        {/* Action Buttons */}
        <div className="flex justify-end space-x-3 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleCreateEvent}
            disabled={!eventData.title || !eventData.date || !eventData.time}
            className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            Create Event
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default GroupEventScheduler;
