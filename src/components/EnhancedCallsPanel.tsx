
import React, { useState } from 'react';
import { Phone, Video, PhoneIncoming, PhoneMissed, PhoneOutgoing, MoreVertical, Trash2, UserX, AlertTriangle, Archive, Star, Clock } from 'lucide-react';

interface Call {
  id: number;
  name: string;
  type: 'incoming' | 'outgoing' | 'missed';
  callType: 'voice' | 'video';
  time: string;
  duration?: string;
  avatar: string;
}

interface EnhancedCallsPanelProps {
  onStartCall: (contact: { name: string; avatar?: string }, isVideo: boolean) => void;
}

const EnhancedCallsPanel: React.FC<EnhancedCallsPanelProps> = ({ onStartCall }) => {
  const [showMenu, setShowMenu] = useState<number | null>(null);

  const calls: Call[] = [
    {
      id: 1,
      name: 'Sarah Wilson',
      type: 'incoming',
      callType: 'video',
      time: '10:30 AM',
      duration: '5:23',
      avatar: '/placeholder.svg'
    },
    {
      id: 2,
      name: 'Mom',
      type: 'outgoing',
      callType: 'voice',
      time: '9:15 AM',
      duration: '12:45',
      avatar: '/placeholder.svg'
    },
    {
      id: 3,
      name: 'Alex Chen',
      type: 'missed',
      callType: 'voice',
      time: 'Yesterday',
      avatar: '/placeholder.svg'
    },
    {
      id: 4,
      name: 'Work Team',
      type: 'incoming',
      callType: 'video',
      time: 'Tuesday',
      duration: '25:12',
      avatar: '/placeholder.svg'
    }
  ];

  const getCallIcon = (type: string) => {
    switch (type) {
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

  const handleCallAction = (action: string, call: Call) => {
    console.log(`Call action: ${action} for call ${call.id}`);
    setShowMenu(null);
    
    switch (action) {
      case 'callback':
        onStartCall({ name: call.name, avatar: call.avatar }, call.callType === 'video');
        break;
      case 'video-call':
        onStartCall({ name: call.name, avatar: call.avatar }, true);
        break;
      case 'remove':
        console.log('Removing call from history');
        break;
      case 'block':
        console.log('Blocking contact');
        break;
      case 'report':
        console.log('Reporting contact');
        break;
      case 'archive':
        console.log('Archiving call');
        break;
      case 'favorite':
        console.log('Adding to favorites');
        break;
      default:
        break;
    }
  };

  const menuOptions = [
    {
      id: 'callback',
      title: 'Call Back',
      icon: Phone,
      color: 'text-green-600'
    },
    {
      id: 'video-call',
      title: 'Video Call',
      icon: Video,
      color: 'text-blue-600'
    },
    {
      id: 'favorite',
      title: 'Add to Favorites',
      icon: Star,
      color: 'text-yellow-600'
    },
    {
      id: 'archive',
      title: 'Archive',
      icon: Archive,
      color: 'text-purple-600'
    },
    {
      id: 'remove',
      title: 'Remove from History',
      icon: Trash2,
      color: 'text-red-600'
    },
    {
      id: 'block',
      title: 'Block Contact',
      icon: UserX,
      color: 'text-orange-600'
    },
    {
      id: 'report',
      title: 'Report Contact',
      icon: AlertTriangle,
      color: 'text-red-600'
    }
  ];

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="p-4 border-b bg-gradient-to-r from-green-50 to-blue-50">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
          Calls
        </h1>
        <p className="text-sm text-gray-600 font-medium">{calls.length} recent calls</p>
      </div>

      {/* Call History */}
      <div className="flex-1 overflow-y-auto">
        {calls.map((call) => (
          <div key={call.id} className="relative">
            <div className="flex items-center space-x-3 p-4 hover:bg-gray-50 border-b border-gray-100">
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-sm">
                    {call.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                  </span>
                </div>
                {call.callType === 'video' && (
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center border-2 border-white">
                    <Video className="w-2 h-2 text-white" />
                  </div>
                )}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <h3 className="font-medium text-gray-900 truncate">{call.name}</h3>
                  {getCallIcon(call.type)}
                </div>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Clock className="w-3 h-3" />
                  <span>{call.time}</span>
                  {call.duration && (
                    <>
                      <span>•</span>
                      <span>{call.duration}</span>
                    </>
                  )}
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => onStartCall({ name: call.name, avatar: call.avatar }, false)}
                  className="p-2 text-green-500 hover:bg-green-50 rounded-full transition-colors"
                >
                  <Phone className="w-5 h-5" />
                </button>
                <button
                  onClick={() => onStartCall({ name: call.name, avatar: call.avatar }, true)}
                  className="p-2 text-blue-500 hover:bg-blue-50 rounded-full transition-colors"
                >
                  <Video className="w-5 h-5" />
                </button>
                <div className="relative">
                  <button
                    onClick={() => setShowMenu(showMenu === call.id ? null : call.id)}
                    className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors"
                  >
                    <MoreVertical className="w-5 h-5" />
                  </button>
                  
                  {/* Dropdown Menu */}
                  {showMenu === call.id && (
                    <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                      {menuOptions.map((option) => {
                        const IconComponent = option.icon;
                        return (
                          <button
                            key={option.id}
                            onClick={() => handleCallAction(option.id, call)}
                            className="w-full flex items-center space-x-3 px-4 py-3 text-left hover:bg-gray-50 transition-colors first:rounded-t-lg last:rounded-b-lg"
                          >
                            <IconComponent className={`w-4 h-4 ${option.color}`} />
                            <span className="text-sm text-gray-700">{option.title}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Click outside to close menu */}
      {showMenu !== null && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setShowMenu(null)}
        />
      )}
    </div>
  );
};

export default EnhancedCallsPanel;
