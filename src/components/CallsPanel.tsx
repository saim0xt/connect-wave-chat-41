
import React, { useState } from 'react';
import { Phone, Video, PhoneIncoming, PhoneOutgoing, PhoneMissed, Clock, Search, MoreVertical } from 'lucide-react';

interface CallsPanelProps {
  onStartCall?: (contact: { name: string; avatar?: string }, isVideo: boolean, isIncoming?: boolean) => void;
}

interface CallRecord {
  id: string;
  name: string;
  type: 'voice' | 'video';
  direction: 'incoming' | 'outgoing' | 'missed';
  timestamp: Date;
  duration?: string;
  avatar?: string;
}

const CallsPanel: React.FC<CallsPanelProps> = ({ onStartCall }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const callHistory: CallRecord[] = [
    {
      id: '1',
      name: 'Alice Johnson',
      type: 'video',
      direction: 'outgoing',
      timestamp: new Date(Date.now() - 30 * 60 * 1000),
      duration: '15:32'
    },
    {
      id: '2',
      name: 'Bob Smith',
      type: 'voice',
      direction: 'incoming',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      duration: '8:45'
    },
    {
      id: '3',
      name: 'Carol Davis',
      type: 'video',
      direction: 'missed',
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000)
    },
    {
      id: '4',
      name: 'David Wilson',
      type: 'voice',
      direction: 'outgoing',
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
      duration: '22:18'
    },
    {
      id: '5',
      name: 'Eva Brown',
      type: 'video',
      direction: 'incoming',
      timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000),
      duration: '3:27'
    }
  ];

  const getCallIcon = (direction: string) => {
    switch (direction) {
      case 'incoming':
        return <PhoneIncoming className="w-4 h-4 text-green-500" />;
      case 'outgoing':
        return <PhoneOutgoing className="w-4 h-4 text-blue-500" />;
      case 'missed':
        return <PhoneMissed className="w-4 h-4 text-red-500" />;
      default:
        return <Phone className="w-4 h-4 text-gray-500" />;
    }
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) {
      const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
      return `${diffInMinutes}m ago`;
    } else if (diffInHours < 24) {
      return `${diffInHours}h ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  const handleCallBack = (call: CallRecord) => {
    onStartCall?.({ name: call.name, avatar: call.avatar }, call.type === 'video');
  };

  const filteredCalls = callHistory.filter(call =>
    call.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="p-4 border-b">
        <h2 className="text-xl font-semibold mb-4">Calls</h2>
        
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search calls..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-gray-100 rounded-full border-none outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white transition-all"
          />
        </div>
      </div>

      {/* Call List */}
      <div className="flex-1 overflow-y-auto">
        {filteredCalls.length > 0 ? (
          <div className="space-y-1">
            {filteredCalls.map((call) => (
              <div key={call.id} className="flex items-center p-4 hover:bg-gray-50 transition-colors">
                {/* Avatar */}
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-sm">
                    {call.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                  </span>
                </div>
                
                {/* Call Info */}
                <div className="flex-1 ml-3 min-w-0">
                  <div className="flex items-center space-x-2">
                    {getCallIcon(call.direction)}
                    <h3 className="font-medium truncate">{call.name}</h3>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-500">
                    <span>{formatTime(call.timestamp)}</span>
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
                
                {/* Action Buttons */}
                <div className="flex items-center space-x-2 flex-shrink-0">
                  <button 
                    onClick={() => handleCallBack(call)}
                    className="p-2 text-gray-500 hover:text-green-600 hover:bg-green-50 rounded-full transition-colors"
                  >
                    <Phone className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={() => onStartCall?.({ name: call.name, avatar: call.avatar }, true)}
                    className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
                  >
                    <Video className="w-5 h-5" />
                  </button>
                  <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full p-8 text-center">
            <Phone className="w-16 h-16 text-gray-300 mb-4" />
            <h3 className="text-lg font-medium text-gray-500 mb-2">No calls found</h3>
            <p className="text-sm text-gray-400">
              {searchTerm ? 'Try adjusting your search' : 'Your call history will appear here'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CallsPanel;
