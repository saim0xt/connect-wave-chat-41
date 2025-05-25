
import React, { useState } from 'react';
import { Plus, Eye, Heart, MessageCircle, Share, MoreVertical } from 'lucide-react';

const StatusPanel = () => {
  const [myStatus, setMyStatus] = useState({
    hasStatus: true,
    image: '/placeholder.svg',
    time: '2 hours ago',
    views: 12
  });

  const statusUpdates = [
    {
      id: 1,
      name: 'Sarah Wilson',
      time: '30 minutes ago',
      image: '/placeholder.svg',
      hasNew: true,
      views: 24
    },
    {
      id: 2,
      name: 'Alex Chen',
      time: '1 hour ago',
      image: '/placeholder.svg',
      hasNew: true,
      views: 18
    },
    {
      id: 3,
      name: 'Mom',
      time: '3 hours ago',
      image: '/placeholder.svg',
      hasNew: false,
      views: 8
    },
    {
      id: 4,
      name: 'Team Project',
      time: '5 hours ago',
      image: '/placeholder.svg',
      hasNew: false,
      views: 32,
      isGroup: true
    }
  ];

  return (
    <div className="h-full bg-white overflow-y-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-500 to-blue-600 text-white p-6">
        <h1 className="text-2xl font-bold">Status</h1>
        <p className="text-white/80 mt-1">Share your moments</p>
      </div>

      {/* My Status */}
      <div className="p-4 border-b bg-gray-50">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center border-4 border-white shadow-lg">
              {myStatus.hasStatus ? (
                <img src={myStatus.image} alt="My Status" className="w-full h-full rounded-full object-cover" />
              ) : (
                <span className="text-white font-bold">Me</span>
              )}
            </div>
            <button className="absolute -bottom-1 -right-1 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center shadow-lg border-2 border-white">
              <Plus className="w-4 h-4 text-white" />
            </button>
          </div>
          
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900">My Status</h3>
            {myStatus.hasStatus ? (
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <span>{myStatus.time}</span>
                <span>•</span>
                <div className="flex items-center space-x-1">
                  <Eye className="w-4 h-4" />
                  <span>{myStatus.views} views</span>
                </div>
              </div>
            ) : (
              <p className="text-sm text-gray-600">Tap to add status update</p>
            )}
          </div>
          
          <button className="p-2 hover:bg-gray-200 rounded-full">
            <MoreVertical className="w-5 h-5 text-gray-500" />
          </button>
        </div>
      </div>

      {/* Recent Updates */}
      <div className="p-4">
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
          Recent Updates
        </h3>
        
        <div className="space-y-3">
          {statusUpdates.map((status) => (
            <div
              key={status.id}
              className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors group"
            >
              <div className="relative">
                <div className={`w-14 h-14 rounded-full flex items-center justify-center border-3 ${
                  status.hasNew 
                    ? 'border-green-500 bg-gradient-to-r from-green-400 to-blue-500' 
                    : 'border-gray-300 bg-gradient-to-r from-gray-400 to-gray-500'
                } p-0.5`}>
                  <div className="w-full h-full bg-white rounded-full flex items-center justify-center">
                    <span className="text-gray-700 font-medium text-sm">
                      {status.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                    </span>
                  </div>
                </div>
                {status.isGroup && (
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center border-2 border-white">
                    <span className="text-white text-xs">G</span>
                  </div>
                )}
              </div>
              
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-gray-900 truncate">{status.name}</h3>
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <span>{status.time}</span>
                  <span>•</span>
                  <div className="flex items-center space-x-1">
                    <Eye className="w-3 h-3" />
                    <span>{status.views}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-1 text-red-500 hover:bg-red-50 rounded">
                  <Heart className="w-4 h-4" />
                </button>
                <button className="p-1 text-blue-500 hover:bg-blue-50 rounded">
                  <MessageCircle className="w-4 h-4" />
                </button>
                <button className="p-1 text-green-500 hover:bg-green-50 rounded">
                  <Share className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating Action Button */}
      <div className="absolute bottom-24 right-4">
        <button className="w-14 h-14 bg-gradient-to-r from-green-500 to-blue-600 rounded-full shadow-lg flex items-center justify-center hover:shadow-xl transition-all duration-200 hover:scale-105">
          <Plus className="w-6 h-6 text-white" />
        </button>
      </div>
    </div>
  );
};

export default StatusPanel;
