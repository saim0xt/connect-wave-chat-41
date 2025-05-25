
import React, { useState } from 'react';
import { Phone, Video, PhoneIncoming, PhoneOutgoing, PhoneMissed, Search, MoreVertical } from 'lucide-react';

interface CallsPanelProps {
  onStartCall: (contact: { name: string; avatar?: string }, isVideo: boolean, isIncoming?: boolean) => void;
}

interface CallRecord {
  id: string;
  name: string;
  type: 'incoming' | 'outgoing' | 'missed';
  isVideo: boolean;
  timestamp: Date;
  duration?: string;
}

const CallsPanel: React.FC<CallsPanelProps> = ({ onStartCall }) => {
  const [searchQuery, setSearchQuery] = useState('');
  
  const callHistory: CallRecord[] = [
    {
      id: '1',
      name: 'John Smith',
      type: 'outgoing',
      isVideo: true,
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      duration: '15:23'
    },
    {
      id: '2',
      name: 'Sarah Wilson',
      type: 'incoming',
      isVideo: false,
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
      duration: '8:45'
    },
    {
      id: '3',
      name: 'Mike Johnson',
      type: 'missed',
      isVideo: false,
      timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000)
    },
    {
      id: '4',
      name: 'Emily Davis',
      type: 'outgoing',
      isVideo: true,
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
      duration: '22:10'
    },
    {
      id: '5',
      name: 'Alex Chen',
      type: 'incoming',
      isVideo: false,
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      duration: '5:32'
    }
  ];

  const getCallIcon = (type: string, isVideo: boolean) => {
    if (isVideo) {
      return <Video className="w-4 h-4" />;
    }
    
    switch (type) {
      case 'incoming':
        return <PhoneIncoming className="w-4 h-4 text-green-500" />;
      case 'outgoing':
        return <PhoneOutgoing className="w-4 h-4 text-blue-500" />;
      case 'missed':
        return <PhoneMissed className="w-4 h-4 text-red-500" />;
      default:
        return <Phone className="w-4 h-4" />;
    }
  };

  const getCallTypeColor = (type: string) => {
    switch (type) {
      case 'incoming':
        return 'text-green-600';
      case 'outgoing':
        return 'text-blue-600';
      case 'missed':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  const formatTimestamp = (date: Date) => {
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) {
      return 'Just now';
    } else if (diffInHours < 24) {
      return `${diffInHours}h ago`;
    } else {
      const diffInDays = Math.floor(diffInHours / 24);
      return `${diffInDays}d ago`;
    }
  };

  const handleCallClick = (contact: { name: string }, isVideo: boolean) => {
    onStartCall({ name: contact.name }, isVideo);
  };

  const filteredCalls = callHistory.filter(call =>
    call.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="h-full bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 flex flex-col">
      {/* Header */}
      <div className="bg-white shadow-sm border-b p-4">
        <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-4">
          Calls
        </h2>
        
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search calls..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-gray-50 rounded-xl border-none outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white transition-all"
          />
        </div>
      </div>

      {/* Call History */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {filteredCalls.length === 0 ? (
          <div className="text-center py-12">
            <Phone className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">No calls found</p>
            <p className="text-gray-400 text-sm">Your call history will appear here</p>
          </div>
        ) : (
          filteredCalls.map((call) => (
            <div
              key={call.id}
              className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3 flex-1 min-w-0">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold text-sm">
                      {call.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                    </span>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2">
                      <h3 className="font-semibold text-gray-900 truncate">{call.name}</h3>
                      <div className={getCallTypeColor(call.type)}>
                        {getCallIcon(call.type, call.isVideo)}
                      </div>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                      <span>{formatTimestamp(call.timestamp)}</span>
                      {call.duration && (
                        <>
                          <span>•</span>
                          <span>{call.duration}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2 flex-shrink-0">
                  <button
                    onClick={() => handleCallClick({ name: call.name }, false)}
                    className="p-2 text-green-600 hover:bg-green-50 rounded-full transition-colors"
                  >
                    <Phone className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleCallClick({ name: call.name }, true)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
                  >
                    <Video className="w-5 h-5" />
                  </button>
                  <button className="p-2 text-gray-400 hover:bg-gray-50 rounded-full transition-colors">
                    <MoreVertical className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CallsPanel;
