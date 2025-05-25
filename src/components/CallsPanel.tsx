
import React, { useState } from 'react';
import { Phone, Video, PhoneCall, PhoneMissed, PhoneIncoming, PhoneOutgoing, MoreVertical } from 'lucide-react';

const CallsPanel = () => {
  const [activeTab, setActiveTab] = useState('all');

  const calls = [
    {
      id: 1,
      name: 'Sarah Wilson',
      type: 'video',
      direction: 'outgoing',
      status: 'answered',
      time: '10:30 AM',
      duration: '12:45',
      date: 'Today'
    },
    {
      id: 2,
      name: 'Mom',
      type: 'voice',
      direction: 'incoming',
      status: 'missed',
      time: '09:15 AM',
      duration: null,
      date: 'Today'
    },
    {
      id: 3,
      name: 'Alex Chen',
      type: 'voice',
      direction: 'outgoing',
      status: 'answered',
      time: '08:45 AM',
      duration: '5:23',
      date: 'Today'
    },
    {
      id: 4,
      name: 'Team Project',
      type: 'video',
      direction: 'incoming',
      status: 'answered',
      time: '06:30 PM',
      duration: '45:12',
      date: 'Yesterday',
      isGroup: true
    },
    {
      id: 5,
      name: 'John Smith',
      type: 'voice',
      direction: 'outgoing',
      status: 'missed',
      time: '02:15 PM',
      duration: null,
      date: 'Yesterday'
    }
  ];

  const getCallIcon = (call) => {
    if (call.status === 'missed') {
      return <PhoneMissed className="w-5 h-5 text-red-500" />;
    }
    
    if (call.direction === 'incoming') {
      return <PhoneIncoming className="w-5 h-5 text-green-500" />;
    }
    
    return <PhoneOutgoing className="w-5 h-5 text-blue-500" />;
  };

  const filteredCalls = calls.filter(call => {
    if (activeTab === 'missed') return call.status === 'missed';
    return true;
  });

  return (
    <div className="h-full bg-white overflow-y-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-500 to-blue-600 text-white p-6">
        <h1 className="text-2xl font-bold">Calls</h1>
        <p className="text-white/80 mt-1">Recent call history</p>
      </div>

      {/* Call Tabs */}
      <div className="p-4 border-b bg-gray-50">
        <div className="flex space-x-1 bg-gray-200 rounded-lg p-1">
          {[
            { id: 'all', label: 'All' },
            { id: 'missed', label: 'Missed' }
          ].map(({ id, label }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
                activeTab === id
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Calls List */}
      <div className="flex-1 overflow-y-auto">
        {filteredCalls.map((call, index) => {
          const isNewDay = index === 0 || call.date !== filteredCalls[index - 1].date;
          
          return (
            <div key={call.id}>
              {isNewDay && (
                <div className="px-4 py-2 bg-gray-100">
                  <h3 className="text-sm font-medium text-gray-600">{call.date}</h3>
                </div>
              )}
              
              <div className="flex items-center space-x-3 p-4 hover:bg-gray-50 cursor-pointer transition-colors border-b border-gray-100">
                <div className="relative">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-medium">
                      {call.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                    </span>
                  </div>
                  {call.isGroup && (
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center border-2 border-white">
                      <span className="text-white text-xs">G</span>
                    </div>
                  )}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2">
                    <h3 className={`font-medium truncate ${
                      call.status === 'missed' ? 'text-red-600' : 'text-gray-900'
                    }`}>
                      {call.name}
                    </h3>
                    {call.type === 'video' && <Video className="w-4 h-4 text-blue-500" />}
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    {getCallIcon(call)}
                    <span>{call.time}</span>
                    {call.duration && (
                      <>
                        <span>•</span>
                        <span>{call.duration}</span>
                      </>
                    )}
                  </div>
                </div>
                
                <div className="flex space-x-1">
                  <button className="p-2 text-green-500 hover:bg-green-50 rounded-full">
                    <Phone className="w-5 h-5" />
                  </button>
                  <button className="p-2 text-blue-500 hover:bg-blue-50 rounded-full">
                    <Video className="w-5 h-5" />
                  </button>
                  <button className="p-2 text-gray-500 hover:bg-gray-50 rounded-full">
                    <MoreVertical className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Floating Action Button */}
      <div className="absolute bottom-24 right-4">
        <button className="w-14 h-14 bg-gradient-to-r from-green-500 to-blue-600 rounded-full shadow-lg flex items-center justify-center hover:shadow-xl transition-all duration-200 hover:scale-105">
          <PhoneCall className="w-6 h-6 text-white" />
        </button>
      </div>
    </div>
  );
};

export default CallsPanel;
