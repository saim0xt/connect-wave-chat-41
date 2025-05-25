
import React, { useState } from 'react';
import { Phone, Video, PhoneIncoming, PhoneOutgoing, PhoneMissed, MoreVertical, Search, Plus, Clock, Users, Calendar } from 'lucide-react';
import CallingInterface from './CallingInterface';

interface Call {
  id: number;
  name: string;
  type: 'voice' | 'video';
  direction: 'incoming' | 'outgoing' | 'missed';
  time: string;
  duration?: string;
  isGroup?: boolean;
  participants?: number;
  avatar?: string;
}

const CallsPanel: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'missed' | 'outgoing' | 'incoming'>('all');
  const [showCalling, setShowCalling] = useState(false);
  const [callingContact, setCallingContact] = useState<{ name: string; avatar?: string } | null>(null);
  const [callingType, setCallingType] = useState<'voice' | 'video'>('voice');
  const [isIncomingCall, setIsIncomingCall] = useState(false);

  const [calls] = useState<Call[]>([
    {
      id: 1,
      name: 'Sarah Johnson',
      type: 'video',
      direction: 'incoming',
      time: '2 min ago',
      duration: '12:45'
    },
    {
      id: 2,
      name: 'Marketing Team',
      type: 'voice',
      direction: 'outgoing',
      time: '1 hour ago',
      duration: '45:30',
      isGroup: true,
      participants: 8
    },
    {
      id: 3,
      name: 'David Chen',
      type: 'voice',
      direction: 'missed',
      time: '3 hours ago'
    },
    {
      id: 4,
      name: 'Emma Wilson',
      type: 'video',
      direction: 'outgoing',
      time: 'Yesterday',
      duration: '8:22'
    },
    {
      id: 5,
      name: 'Project Alpha',
      type: 'video',
      direction: 'incoming',
      time: 'Yesterday',
      duration: '1:25:15',
      isGroup: true,
      participants: 12
    },
    {
      id: 6,
      name: 'Michael Brown',
      type: 'voice',
      direction: 'missed',
      time: '2 days ago'
    },
    {
      id: 7,
      name: 'Lisa Garcia',
      type: 'video',
      direction: 'outgoing',
      time: '3 days ago',
      duration: '5:48'
    },
    {
      id: 8,
      name: 'Support Team',
      type: 'voice',
      direction: 'incoming',
      time: '1 week ago',
      duration: '22:10',
      isGroup: true,
      participants: 5
    }
  ]);

  const getCallIcon = (direction: string, type: string) => {
    if (direction === 'missed') {
      return <PhoneMissed className="w-4 h-4 text-red-500" />;
    } else if (direction === 'incoming') {
      return <PhoneIncoming className="w-4 h-4 text-green-500" />;
    } else {
      return <PhoneOutgoing className="w-4 h-4 text-blue-500" />;
    }
  };

  const getTypeIcon = (type: string) => {
    return type === 'video' ? 
      <Video className="w-4 h-4 text-purple-500" /> : 
      <Phone className="w-4 h-4 text-gray-500" />;
  };

  const filteredCalls = calls.filter(call => {
    const matchesSearch = call.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = selectedFilter === 'all' || call.direction === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  const handleCall = (contact: { name: string; avatar?: string }, type: 'voice' | 'video') => {
    console.log(`Starting ${type} call with`, contact.name);
    setCallingContact(contact);
    setCallingType(type);
    setShowCalling(true);
    setIsIncomingCall(false);
  };

  const handleEndCall = () => {
    console.log('Call ended');
    setShowCalling(false);
    setCallingContact(null);
    setIsIncomingCall(false);
  };

  const handleAcceptCall = () => {
    console.log('Call accepted');
    setIsIncomingCall(false);
  };

  const handleDeclineCall = () => {
    console.log('Call declined');
    setShowCalling(false);
    setCallingContact(null);
    setIsIncomingCall(false);
  };

  if (showCalling && callingContact) {
    return (
      <CallingInterface
        contact={callingContact}
        isVideo={callingType === 'video'}
        isIncoming={isIncomingCall}
        onEndCall={handleEndCall}
        onAcceptCall={handleAcceptCall}
        onDeclineCall={handleDeclineCall}
      />
    );
  }

  return (
    <div className="h-full flex flex-col bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <div className="p-4 bg-white border-b">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Calls
          </h1>
          <button className="p-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-full hover:shadow-lg transition-all duration-200 hover:scale-105">
            <Plus className="w-5 h-5" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search calls..."
            className="w-full pl-10 pr-4 py-3 bg-gray-100 rounded-xl border-none focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex space-x-1 bg-gray-100 rounded-xl p-1">
          {[
            { id: 'all', label: 'All' },
            { id: 'missed', label: 'Missed' },
            { id: 'outgoing', label: 'Outgoing' },
            { id: 'incoming', label: 'Incoming' }
          ].map((filter) => (
            <button
              key={filter.id}
              onClick={() => setSelectedFilter(filter.id as any)}
              className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                selectedFilter === filter.id
                  ? 'bg-white text-purple-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* Calls List */}
      <div className="flex-1 overflow-y-auto">
        {filteredCalls.length > 0 ? (
          <div className="divide-y divide-gray-100">
            {filteredCalls.map((call) => (
              <div
                key={call.id}
                className="p-4 hover:bg-gray-50 transition-colors cursor-pointer group"
              >
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">
                        {call.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                      </span>
                    </div>
                    {call.isGroup && (
                      <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-yellow-400 rounded-full flex items-center justify-center border-2 border-white">
                        <Users className="w-3 h-3 text-white" />
                      </div>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-1">
                      <h3 className="font-semibold text-gray-900 truncate">{call.name}</h3>
                      {call.isGroup && (
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                          {call.participants} members
                        </span>
                      )}
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                      {getCallIcon(call.direction, call.type)}
                      {getTypeIcon(call.type)}
                      <span>{call.time}</span>
                      {call.duration && (
                        <>
                          <span>•</span>
                          <div className="flex items-center space-x-1">
                            <Clock className="w-3 h-3" />
                            <span>{call.duration}</span>
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Call Actions */}
                  <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => handleCall({ name: call.name, avatar: call.avatar }, 'voice')}
                      className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-full transition-colors"
                    >
                      <Phone className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleCall({ name: call.name, avatar: call.avatar }, 'video')}
                      className="p-2 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-full transition-colors"
                    >
                      <Video className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-full transition-colors">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center p-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No calls found</h3>
              <p className="text-gray-500 mb-4">
                {searchQuery ? 'Try adjusting your search terms' : 'Your call history will appear here'}
              </p>
              <button className="px-4 py-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg hover:shadow-lg transition-all duration-200 hover:scale-105">
                Make a call
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Quick Action Bar */}
      <div className="p-4 bg-white border-t">
        <div className="flex justify-center space-x-4">
          <button className="flex-1 flex items-center justify-center space-x-2 p-3 bg-green-100 text-green-700 rounded-xl hover:bg-green-200 transition-colors">
            <Phone className="w-5 h-5" />
            <span className="font-medium">Voice Call</span>
          </button>
          <button className="flex-1 flex items-center justify-center space-x-2 p-3 bg-purple-100 text-purple-700 rounded-xl hover:bg-purple-200 transition-colors">
            <Video className="w-5 h-5" />
            <span className="font-medium">Video Call</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default CallsPanel;
