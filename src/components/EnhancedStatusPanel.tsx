import React, { useState } from 'react';
import { Plus, Eye, Heart, MessageCircle, Share, MoreVertical, Camera, Video, Type, Image, Clock, Users, Lock, Globe, Send, X } from 'lucide-react';
import { StatusUpdate } from '../types/Message';

const EnhancedStatusPanel = () => {
  const [showCreateMenu, setShowCreateMenu] = useState(false);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [statusType, setStatusType] = useState<'text' | 'image' | 'video'>('text');
  const [statusText, setStatusText] = useState('');
  const [selectedPrivacy, setSelectedPrivacy] = useState<'everyone' | 'contacts' | 'close-friends'>('contacts');
  
  const [myStatus, setMyStatus] = useState({
    hasStatus: true,
    image: '/placeholder.svg',
    time: '2 hours ago',
    views: 12,
    type: 'image' as const
  });

  const statusUpdates: StatusUpdate[] = [
    {
      id: '1',
      userId: 'user1',
      userName: 'Sarah Wilson',
      type: 'image',
      content: '/placeholder.svg',
      text: 'Beautiful sunset today! 🌅',
      mediaUrl: '/placeholder.svg',
      timestamp: '30 minutes ago',
      expiresAt: '23 hours',
      views: ['user2', 'user3', 'user4'],
      reactions: { heart: 5, thumbsUp: 3 },
      privacy: 'contacts',
      allowedViewers: []
    },
    {
      id: '2',
      userId: 'user2',
      userName: 'Alex Chen',
      type: 'text',
      content: 'Just finished an amazing book! 📚 Highly recommend "The Midnight Library"',
      timestamp: '1 hour ago',
      expiresAt: '22 hours',
      views: ['user1', 'user3'],
      reactions: { thumbsUp: 2 },
      privacy: 'contacts',
      allowedViewers: []
    },
    {
      id: '3',
      userId: 'user3',
      userName: 'Team Project',
      type: 'video',
      content: '/video-placeholder.mp4',
      text: 'Project progress update',
      mediaUrl: '/video-placeholder.mp4',
      timestamp: '3 hours ago',
      expiresAt: '20 hours',
      views: ['user1', 'user2', 'user4', 'user5'],
      reactions: { heart: 8, thumbsUp: 12 },
      privacy: 'everyone',
      allowedViewers: []
    }
  ];

  const openStatusModal = (type: 'text' | 'image' | 'video') => {
    setStatusType(type);
    setStatusText('');
    setShowCreateMenu(false);
    setShowStatusModal(true);
  };

  const createTextStatus = () => openStatusModal('text');
  const createImageStatus = () => openStatusModal('image');
  const createVideoStatus = () => openStatusModal('video');

  const handlePostStatus = () => {
    if (statusText.trim() || statusType !== 'text') {
      console.log('Posting status:', { type: statusType, text: statusText, privacy: selectedPrivacy });
      setShowStatusModal(false);
      setStatusText('');
      // TODO: Add status to list and implement 24h expiry
    }
  };

  const handleMediaCapture = () => {
    console.log('Opening camera/gallery for', statusType);
    // TODO: Implement media capture/selection
  };

  const getPrivacyIcon = (privacy: string) => {
    switch (privacy) {
      case 'everyone':
        return <Globe className="w-3 h-3 text-blue-500" />;
      case 'contacts':
        return <Users className="w-3 h-3 text-green-500" />;
      case 'close-friends':
        return <Heart className="w-3 h-3 text-pink-500" />;
      default:
        return <Lock className="w-3 h-3 text-gray-500" />;
    }
  };

  const getStatusBorderColor = (hasNew: boolean) => {
    return hasNew 
      ? 'ring-4 ring-gradient-to-r from-purple-500 to-pink-500 ring-offset-2' 
      : 'ring-2 ring-gray-300';
  };

  return (
    <>
      <div className="h-full bg-white overflow-y-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-500 via-blue-500 to-purple-600 text-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Status</h1>
              <p className="text-white/80 mt-1">Share your moments • 24h</p>
            </div>
            <button 
              onClick={() => setShowCreateMenu(!showCreateMenu)}
              className="p-3 bg-white/20 rounded-full hover:bg-white/30 transition-colors backdrop-blur-sm"
            >
              <Plus className="w-6 h-6" />
            </button>
          </div>

          {/* Privacy Settings */}
          <div className="mt-4 p-3 bg-white/10 rounded-xl backdrop-blur-sm">
            <p className="text-sm text-white/90 mb-2">Default Privacy:</p>
            <div className="flex space-x-2">
              {[
                { id: 'everyone', label: 'Everyone', icon: Globe },
                { id: 'contacts', label: 'Contacts', icon: Users },
                { id: 'close-friends', label: 'Close Friends', icon: Heart }
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setSelectedPrivacy(id as any)}
                  className={`flex items-center space-x-1 px-3 py-1 rounded-lg text-xs transition-colors ${
                    selectedPrivacy === id 
                      ? 'bg-white text-purple-600 font-medium' 
                      : 'bg-white/20 text-white hover:bg-white/30'
                  }`}
                >
                  <Icon className="w-3 h-3" />
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Create Status Menu */}
        {showCreateMenu && (
          <div className="p-4 bg-gradient-to-r from-purple-50 to-blue-50 border-b">
            <div className="grid grid-cols-3 gap-3">
              <button 
                onClick={createTextStatus}
                className="flex flex-col items-center p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-200 border-2 border-transparent hover:border-purple-200"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mb-2">
                  <Type className="w-6 h-6 text-white" />
                </div>
                <span className="text-sm font-medium text-gray-700">Text</span>
              </button>

              <button 
                onClick={createImageStatus}
                className="flex flex-col items-center p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-200 border-2 border-transparent hover:border-green-200"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center mb-2">
                  <Camera className="w-6 h-6 text-white" />
                </div>
                <span className="text-sm font-medium text-gray-700">Photo</span>
              </button>

              <button 
                onClick={createVideoStatus}
                className="flex flex-col items-center p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-200 border-2 border-transparent hover:border-red-200"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-pink-500 rounded-full flex items-center justify-center mb-2">
                  <Video className="w-6 h-6 text-white" />
                </div>
                <span className="text-sm font-medium text-gray-700">Video</span>
              </button>
            </div>
          </div>
        )}

        {/* My Status */}
        <div className="p-4 border-b bg-gray-50">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <div className={`w-16 h-16 rounded-full overflow-hidden ${myStatus.hasStatus ? 'ring-4 ring-green-500 ring-offset-2' : 'ring-2 ring-gray-300'}`}>
                {myStatus.hasStatus ? (
                  <img src={myStatus.image} alt="My Status" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-gradient-to-r from-blue-400 to-purple-500 flex items-center justify-center">
                    <span className="text-white font-bold text-lg">Me</span>
                  </div>
                )}
              </div>
              <button 
                onClick={() => setShowCreateMenu(!showCreateMenu)}
                className="absolute -bottom-1 -right-1 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center shadow-lg border-2 border-white hover:bg-green-600 transition-colors"
              >
                <Plus className="w-4 h-4 text-white" />
              </button>
            </div>
            
            <div className="flex-1">
              <h3 className="font-bold text-gray-900 text-lg">My Status</h3>
              {myStatus.hasStatus ? (
                <div className="flex items-center space-x-3 text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{myStatus.time}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Eye className="w-4 h-4" />
                    <span>{myStatus.views} views</span>
                  </div>
                  {getPrivacyIcon(selectedPrivacy)}
                </div>
              ) : (
                <p className="text-sm text-gray-600">Tap to add status update</p>
              )}
            </div>
            
            <button className="p-2 hover:bg-gray-200 rounded-full transition-colors">
              <MoreVertical className="w-5 h-5 text-gray-500" />
            </button>
          </div>
        </div>

        {/* Recent Updates */}
        <div className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-800">Recent Updates</h3>
            <span className="text-sm text-gray-500">{statusUpdates.length} updates</span>
          </div>
          
          <div className="space-y-4">
            {statusUpdates.map((status) => (
              <div
                key={status.id}
                className="bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer group border border-gray-100"
              >
                <div className="flex items-start space-x-3">
                  <div className="relative">
                    <div className="w-14 h-14 rounded-full ring-4 ring-gradient-to-r from-purple-500 to-pink-500 ring-offset-2 overflow-hidden">
                      <div className="w-full h-full bg-gradient-to-r from-purple-400 to-blue-500 flex items-center justify-center">
                        <span className="text-white font-bold text-sm">
                          {status.userName.split(' ').map(n => n[0]).join('').substring(0, 2)}
                        </span>
                      </div>
                    </div>
                    {status.type === 'video' && (
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center border-2 border-white">
                        <Video className="w-3 h-3 text-white" />
                      </div>
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <h3 className="font-bold text-gray-900 truncate">{status.userName}</h3>
                        {getPrivacyIcon(status.privacy)}
                      </div>
                      <div className="flex items-center space-x-1 text-xs text-gray-500">
                        <Clock className="w-3 h-3" />
                        <span>{status.timestamp}</span>
                      </div>
                    </div>

                    {status.type === 'text' && (
                      <p className="text-sm text-gray-700 leading-relaxed mb-3">{status.content}</p>
                    )}

                    {(status.type === 'image' || status.type === 'video') && (
                      <div className="mb-3">
                        <div className="relative rounded-lg overflow-hidden bg-gray-100 aspect-video">
                          {status.type === 'image' ? (
                            <img src={status.mediaUrl} alt="Status" className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full bg-gradient-to-r from-gray-200 to-gray-300 flex items-center justify-center">
                              <Video className="w-12 h-12 text-gray-500" />
                            </div>
                          )}
                        </div>
                        {status.text && (
                          <p className="text-sm text-gray-700 mt-2">{status.text}</p>
                        )}
                      </div>
                    )}

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-1 text-sm text-gray-500">
                          <Eye className="w-4 h-4" />
                          <span>{status.views.length}</span>
                        </div>
                        
                        {Object.keys(status.reactions).length > 0 && (
                          <div className="flex items-center space-x-1">
                            {Object.entries(status.reactions).map(([reaction, count]) => (
                              <div key={reaction} className="flex items-center space-x-1 text-sm">
                                <span>{reaction === 'heart' ? '❤️' : '👍'}</span>
                                <span className="text-gray-600">{count}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors">
                          <Heart className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-blue-500 hover:bg-blue-50 rounded-full transition-colors">
                          <MessageCircle className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-green-500 hover:bg-green-50 rounded-full transition-colors">
                          <Share className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="mt-2 flex items-center space-x-2 text-xs text-gray-500">
                      <span>Expires in {status.expiresAt}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Floating Action Button */}
        <div className="fixed bottom-24 right-4">
          <button 
            onClick={() => setShowCreateMenu(!showCreateMenu)}
            className="w-16 h-16 bg-gradient-to-r from-green-500 via-blue-500 to-purple-600 rounded-full shadow-2xl flex items-center justify-center hover:shadow-3xl transition-all duration-300 hover:scale-110"
          >
            <Plus className="w-8 h-8 text-white" />
          </button>
        </div>
      </div>

      {/* Status Creation Modal */}
      {showStatusModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md">
            {/* Header */}
            <div className={`p-4 rounded-t-2xl text-white ${
              statusType === 'text' ? 'bg-gradient-to-r from-purple-500 to-blue-500' :
              statusType === 'image' ? 'bg-gradient-to-r from-green-500 to-teal-500' :
              'bg-gradient-to-r from-red-500 to-pink-500'
            }`}>
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold">
                  {statusType === 'text' ? 'Text Status' :
                   statusType === 'image' ? 'Photo Status' : 'Video Status'}
                </h2>
                <button 
                  onClick={() => setShowStatusModal(false)}
                  className="p-2 hover:bg-white/20 rounded-full transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-4">
              {statusType === 'text' ? (
                <textarea
                  value={statusText}
                  onChange={(e) => setStatusText(e.target.value)}
                  placeholder="What's on your mind?"
                  className="w-full h-32 p-4 border border-gray-200 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-purple-500"
                  autoFocus
                />
              ) : (
                <div className="space-y-4">
                  <button 
                    onClick={handleMediaCapture}
                    className={`w-full p-8 border-2 border-dashed rounded-xl transition-colors ${
                      statusType === 'image' 
                        ? 'border-green-300 hover:border-green-400 bg-green-50 hover:bg-green-100' 
                        : 'border-red-300 hover:border-red-400 bg-red-50 hover:bg-red-100'
                    }`}
                  >
                    <div className="flex flex-col items-center space-y-3">
                      <div className={`w-16 h-16 rounded-full flex items-center justify-center ${
                        statusType === 'image' ? 'bg-green-500' : 'bg-red-500'
                      }`}>
                        {statusType === 'image' ? 
                          <Camera className="w-8 h-8 text-white" /> : 
                          <Video className="w-8 h-8 text-white" />
                        }
                      </div>
                      <div className="text-center">
                        <p className="font-medium text-gray-900">
                          {statusType === 'image' ? 'Take Photo or Choose from Gallery' : 'Record Video or Choose from Gallery'}
                        </p>
                        <p className="text-sm text-gray-600 mt-1">
                          {statusType === 'image' ? 'Share a moment with your friends' : 'Record up to 30 seconds'}
                        </p>
                      </div>
                    </div>
                  </button>

                  <textarea
                    value={statusText}
                    onChange={(e) => setStatusText(e.target.value)}
                    placeholder="Add a caption..."
                    className="w-full h-20 p-3 border border-gray-200 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
              )}

              {/* Privacy Selection */}
              <div className="mt-4">
                <p className="text-sm font-medium text-gray-700 mb-2">Who can see this:</p>
                <div className="flex space-x-2">
                  {[
                    { id: 'everyone', label: 'Everyone', icon: Globe },
                    { id: 'contacts', label: 'Contacts', icon: Users },
                    { id: 'close-friends', label: 'Close Friends', icon: Heart }
                  ].map(({ id, label, icon: Icon }) => (
                    <button
                      key={id}
                      onClick={() => setSelectedPrivacy(id as any)}
                      className={`flex items-center space-x-1 px-3 py-2 rounded-lg text-xs transition-colors ${
                        selectedPrivacy === id 
                          ? 'bg-purple-500 text-white font-medium' 
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      <Icon className="w-3 h-3" />
                      <span>{label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 border-t flex space-x-3">
              <button 
                onClick={() => setShowStatusModal(false)}
                className="flex-1 py-3 bg-gray-200 text-gray-700 rounded-xl font-medium hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handlePostStatus}
                className={`flex-1 py-3 text-white rounded-xl font-medium transition-colors flex items-center justify-center space-x-2 ${
                  statusType === 'text' ? 'bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600' :
                  statusType === 'image' ? 'bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600' :
                  'bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600'
                }`}
              >
                <Send className="w-4 h-4" />
                <span>Post Status</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default EnhancedStatusPanel;
