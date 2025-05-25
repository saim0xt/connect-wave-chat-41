
import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Users, Plus, Bell, X, CheckCircle, AlertCircle } from 'lucide-react';
import CompactBottomSheet from '../CompactBottomSheet';

interface Event {
  id: number;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  organizer: string;
  attendees: string[];
  maxAttendees?: number;
  status: 'upcoming' | 'ongoing' | 'completed' | 'cancelled';
  reminderSet: boolean;
}

interface GroupEventSchedulingScreenProps {
  isOpen: boolean;
  onClose: () => void;
  groupName: string;
}

const GroupEventSchedulingScreen: React.FC<GroupEventSchedulingScreenProps> = ({ isOpen, onClose, groupName }) => {
  const [events, setEvents] = useState<Event[]>([
    {
      id: 1,
      title: 'Team Building Workshop',
      description: 'Interactive workshop to improve team collaboration',
      date: '2024-01-25',
      time: '14:00',
      location: 'Conference Room A',
      organizer: 'Alice',
      attendees: ['Bob', 'Charlie', 'Diana'],
      maxAttendees: 15,
      status: 'upcoming',
      reminderSet: true
    },
    {
      id: 2,
      title: 'Project Review Meeting',
      description: 'Monthly review of project progress and next steps',
      date: '2024-01-28',
      time: '10:00',
      location: 'Virtual (Zoom)',
      organizer: 'Bob',
      attendees: ['Alice', 'Emma', 'Frank'],
      status: 'upcoming',
      reminderSet: false
    }
  ]);

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newEvent, setNewEvent] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    location: '',
    maxAttendees: ''
  });

  const handleCreateEvent = () => {
    if (!newEvent.title.trim() || !newEvent.date || !newEvent.time) return;

    const event: Event = {
      id: Date.now(),
      title: newEvent.title.trim(),
      description: newEvent.description.trim(),
      date: newEvent.date,
      time: newEvent.time,
      location: newEvent.location.trim(),
      organizer: 'You',
      attendees: [],
      maxAttendees: newEvent.maxAttendees ? parseInt(newEvent.maxAttendees) : undefined,
      status: 'upcoming',
      reminderSet: false
    };

    setEvents([event, ...events]);
    setNewEvent({
      title: '',
      description: '',
      date: '',
      time: '',
      location: '',
      maxAttendees: ''
    });
    setShowCreateForm(false);
  };

  const handleJoinEvent = (eventId: number) => {
    setEvents(events.map(event => 
      event.id === eventId 
        ? { ...event, attendees: [...event.attendees, 'You'] }
        : event
    ));
  };

  const handleLeaveEvent = (eventId: number) => {
    setEvents(events.map(event => 
      event.id === eventId 
        ? { ...event, attendees: event.attendees.filter(a => a !== 'You') }
        : event
    ));
  };

  const handleToggleReminder = (eventId: number) => {
    setEvents(events.map(event => 
      event.id === eventId 
        ? { ...event, reminderSet: !event.reminderSet }
        : event
    ));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming': return 'bg-blue-100 text-blue-800';
      case 'ongoing': return 'bg-green-100 text-green-800';
      case 'completed': return 'bg-gray-100 text-gray-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'upcoming': return <Clock className="w-3 h-3" />;
      case 'ongoing': return <CheckCircle className="w-3 h-3" />;
      case 'completed': return <CheckCircle className="w-3 h-3" />;
      case 'cancelled': return <AlertCircle className="w-3 h-3" />;
      default: return <Clock className="w-3 h-3" />;
    }
  };

  const isUserAttending = (event: Event) => event.attendees.includes('You');

  return (
    <CompactBottomSheet isOpen={isOpen} onClose={onClose} title={`Events - ${groupName}`} height="lg">
      <div className="p-4 space-y-4">
        {/* Info Banner */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-3">
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4 text-green-600" />
            <p className="text-sm text-green-700">
              Schedule group events and manage attendance with reminders.
            </p>
          </div>
        </div>

        {/* Create Event Button */}
        <button
          onClick={() => setShowCreateForm(true)}
          className="w-full flex items-center justify-center space-x-2 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Create New Event</span>
        </button>

        {/* Create Event Form */}
        {showCreateForm && (
          <div className="bg-gray-50 rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-medium text-gray-900">New Event</h3>
              <button
                onClick={() => setShowCreateForm(false)}
                className="p-1 text-gray-400 hover:text-gray-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <input
              type="text"
              value={newEvent.title}
              onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
              placeholder="Event title..."
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />

            <textarea
              value={newEvent.description}
              onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
              placeholder="Event description..."
              rows={2}
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
            />

            <div className="grid grid-cols-2 gap-2">
              <input
                type="date"
                value={newEvent.date}
                onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
                className="p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
              <input
                type="time"
                value={newEvent.time}
                onChange={(e) => setNewEvent({ ...newEvent, time: e.target.value })}
                className="p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>

            <input
              type="text"
              value={newEvent.location}
              onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
              placeholder="Location..."
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />

            <input
              type="number"
              value={newEvent.maxAttendees}
              onChange={(e) => setNewEvent({ ...newEvent, maxAttendees: e.target.value })}
              placeholder="Max attendees (optional)"
              className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />

            <div className="flex space-x-2">
              <button
                onClick={handleCreateEvent}
                disabled={!newEvent.title.trim() || !newEvent.date || !newEvent.time}
                className="flex-1 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                Create Event
              </button>
              <button
                onClick={() => setShowCreateForm(false)}
                className="flex-1 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Events List */}
        <div className="space-y-3 max-h-80 overflow-y-auto">
          {events.map((event) => (
            <div key={event.id} className="bg-white border border-gray-200 rounded-lg p-3">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-gray-900">{event.title}</h4>
                  {event.description && (
                    <p className="text-sm text-gray-600 mt-1">{event.description}</p>
                  )}
                </div>
                <div className="flex items-center space-x-2 ml-2">
                  <span className={`px-2 py-1 text-xs rounded-full flex items-center space-x-1 ${getStatusColor(event.status)}`}>
                    {getStatusIcon(event.status)}
                    <span>{event.status}</span>
                  </span>
                </div>
              </div>

              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex items-center space-x-1">
                  <Calendar className="w-3 h-3" />
                  <span>{event.date} at {event.time}</span>
                </div>
                
                {event.location && (
                  <div className="flex items-center space-x-1">
                    <MapPin className="w-3 h-3" />
                    <span>{event.location}</span>
                  </div>
                )}

                <div className="flex items-center space-x-1">
                  <Users className="w-3 h-3" />
                  <span>
                    {event.attendees.length} attending
                    {event.maxAttendees && ` (max ${event.maxAttendees})`}
                  </span>
                  <span>• Organized by {event.organizer}</span>
                </div>
              </div>

              <div className="flex items-center justify-between mt-3 pt-2 border-t border-gray-100">
                <div className="flex space-x-2">
                  {event.status === 'upcoming' && (
                    <>
                      {isUserAttending(event) ? (
                        <button
                          onClick={() => handleLeaveEvent(event.id)}
                          className="px-3 py-1 bg-red-100 text-red-700 text-sm rounded hover:bg-red-200 transition-colors"
                        >
                          Leave
                        </button>
                      ) : (
                        <button
                          onClick={() => handleJoinEvent(event.id)}
                          disabled={event.maxAttendees ? event.attendees.length >= event.maxAttendees : false}
                          className="px-3 py-1 bg-green-100 text-green-700 text-sm rounded hover:bg-green-200 disabled:bg-gray-100 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors"
                        >
                          Join
                        </button>
                      )}
                    </>
                  )}
                </div>

                {event.status === 'upcoming' && (
                  <button
                    onClick={() => handleToggleReminder(event.id)}
                    className={`p-1 rounded transition-colors ${
                      event.reminderSet 
                        ? 'text-yellow-600 bg-yellow-50 hover:bg-yellow-100' 
                        : 'text-gray-400 hover:text-yellow-600 hover:bg-yellow-50'
                    }`}
                    title={event.reminderSet ? 'Reminder set' : 'Set reminder'}
                  >
                    <Bell className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </CompactBottomSheet>
  );
};

export default GroupEventSchedulingScreen;
