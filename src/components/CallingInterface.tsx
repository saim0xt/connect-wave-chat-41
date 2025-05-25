
import React, { useState, useEffect } from 'react';
import { Phone, PhoneOff, Mic, MicOff, Video, VideoOff, Volume2, VolumeX, RotateCcw, MessageSquare, UserPlus, Pause, Play } from 'lucide-react';

interface Contact {
  name: string;
  avatar?: string;
}

interface CallingInterfaceProps {
  contact: Contact;
  isVideo: boolean;
  isIncoming: boolean;
  onEndCall: () => void;
  onAcceptCall: () => void;
  onDeclineCall: () => void;
}

const CallingInterface: React.FC<CallingInterfaceProps> = ({
  contact,
  isVideo,
  isIncoming,
  onEndCall,
  onAcceptCall,
  onDeclineCall
}) => {
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoEnabled, setIsVideoEnabled] = useState(isVideo);
  const [isSpeakerOn, setIsSpeakerOn] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  const [callStatus, setCallStatus] = useState<'connecting' | 'ringing' | 'connected' | 'ended'>('connecting');
  const [isOnHold, setIsOnHold] = useState(false);

  useEffect(() => {
    if (isIncoming) {
      setCallStatus('ringing');
    } else {
      setCallStatus('connecting');
      // Simulate connection after 3 seconds
      const timer = setTimeout(() => {
        setCallStatus('connected');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isIncoming]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (callStatus === 'connected') {
      interval = setInterval(() => {
        setCallDuration(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [callStatus]);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAccept = () => {
    setCallStatus('connected');
    onAcceptCall();
  };

  const getStatusText = () => {
    switch (callStatus) {
      case 'connecting':
        return 'Connecting...';
      case 'ringing':
        return isIncoming ? 'Incoming call' : 'Ringing...';
      case 'connected':
        return formatDuration(callDuration);
      case 'ended':
        return 'Call ended';
      default:
        return '';
    }
  };

  const backgroundClass = isVideo ? 'bg-black' : 'bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900';

  return (
    <div className={`h-full flex flex-col ${backgroundClass} text-white relative overflow-hidden`}>
      {/* Background Animation */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Header */}
      <div className="relative z-10 p-6 text-center">
        <div className="text-sm opacity-75 mb-2">{getStatusText()}</div>
        {callStatus === 'connected' && (
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-sm">Connected</span>
          </div>
        )}
      </div>

      {/* Contact Info */}
      <div className="flex-1 flex flex-col items-center justify-center relative z-10 px-6">
        {isVideo && callStatus === 'connected' ? (
          <div className="w-full h-64 bg-gray-800 rounded-2xl mb-6 relative overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-2xl font-bold">
                    {contact.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                  </span>
                </div>
                <p className="text-sm opacity-75">Video connecting...</p>
              </div>
            </div>
            {/* Self video preview */}
            <div className="absolute top-4 right-4 w-24 h-32 bg-gray-700 rounded-lg border-2 border-white/20">
              <div className="w-full h-full flex items-center justify-center">
                <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-blue-500 rounded-full"></div>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center mb-8">
            <div className="w-32 h-32 bg-gradient-to-r from-purple-500 via-blue-500 to-indigo-500 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse shadow-2xl">
              <span className="text-4xl font-bold">
                {contact.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
              </span>
            </div>
            <h2 className="text-2xl font-bold mb-2">{contact.name}</h2>
            <p className="text-lg opacity-75">{getStatusText()}</p>
          </div>
        )}

        {/* Call Status Indicators */}
        {callStatus === 'connected' && (
          <div className="flex items-center space-x-6 mb-8">
            {isMuted && (
              <div className="flex items-center space-x-2 bg-red-500/20 px-3 py-1 rounded-full">
                <MicOff className="w-4 h-4" />
                <span className="text-sm">Muted</span>
              </div>
            )}
            {isOnHold && (
              <div className="flex items-center space-x-2 bg-yellow-500/20 px-3 py-1 rounded-full">
                <Pause className="w-4 h-4" />
                <span className="text-sm">On Hold</span>
              </div>
            )}
            {!isVideoEnabled && isVideo && (
              <div className="flex items-center space-x-2 bg-gray-500/20 px-3 py-1 rounded-full">
                <VideoOff className="w-4 h-4" />
                <span className="text-sm">Video Off</span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Call Controls */}
      <div className="relative z-10 p-6">
        {isIncoming && callStatus === 'ringing' ? (
          // Incoming call buttons
          <div className="flex items-center justify-center space-x-8">
            <button
              onClick={onDeclineCall}
              className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center hover:bg-red-600 transition-all duration-300 hover:scale-110 shadow-2xl"
            >
              <PhoneOff className="w-8 h-8" />
            </button>
            <button
              onClick={handleAccept}
              className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center hover:bg-green-600 transition-all duration-300 hover:scale-110 shadow-2xl animate-pulse"
            >
              <Phone className="w-8 h-8" />
            </button>
          </div>
        ) : (
          // Active call controls
          <div className="space-y-6">
            {/* Primary Controls */}
            <div className="flex items-center justify-center space-x-4">
              <button
                onClick={() => setIsMuted(!isMuted)}
                className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg ${
                  isMuted ? 'bg-red-500 hover:bg-red-600' : 'bg-white/20 hover:bg-white/30'
                }`}
              >
                {isMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
              </button>

              {isVideo && (
                <button
                  onClick={() => setIsVideoEnabled(!isVideoEnabled)}
                  className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg ${
                    !isVideoEnabled ? 'bg-red-500 hover:bg-red-600' : 'bg-white/20 hover:bg-white/30'
                  }`}
                >
                  {isVideoEnabled ? <Video className="w-6 h-6" /> : <VideoOff className="w-6 h-6" />}
                </button>
              )}

              <button
                onClick={onEndCall}
                className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center hover:bg-red-600 transition-all duration-300 hover:scale-110 shadow-2xl"
              >
                <PhoneOff className="w-8 h-8" />
              </button>

              <button
                onClick={() => setIsSpeakerOn(!isSpeakerOn)}
                className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg ${
                  isSpeakerOn ? 'bg-blue-500 hover:bg-blue-600' : 'bg-white/20 hover:bg-white/30'
                }`}
              >
                {isSpeakerOn ? <Volume2 className="w-6 h-6" /> : <VolumeX className="w-6 h-6" />}
              </button>

              {callStatus === 'connected' && (
                <button
                  onClick={() => setIsOnHold(!isOnHold)}
                  className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg ${
                    isOnHold ? 'bg-yellow-500 hover:bg-yellow-600' : 'bg-white/20 hover:bg-white/30'
                  }`}
                >
                  {isOnHold ? <Play className="w-6 h-6" /> : <Pause className="w-6 h-6" />}
                </button>
              )}
            </div>

            {/* Secondary Controls */}
            {callStatus === 'connected' && (
              <div className="flex items-center justify-center space-x-4">
                {isVideo && (
                  <button className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-all duration-300 hover:scale-110">
                    <RotateCcw className="w-5 h-5" />
                  </button>
                )}
                <button className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-all duration-300 hover:scale-110">
                  <MessageSquare className="w-5 h-5" />
                </button>
                <button className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-all duration-300 hover:scale-110">
                  <UserPlus className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Call Quality Indicator */}
        {callStatus === 'connected' && (
          <div className="flex items-center justify-center mt-4">
            <div className="flex items-center space-x-1">
              <div className="w-1 h-3 bg-green-400 rounded-full"></div>
              <div className="w-1 h-4 bg-green-400 rounded-full"></div>
              <div className="w-1 h-2 bg-green-400 rounded-full"></div>
              <div className="w-1 h-4 bg-green-400 rounded-full"></div>
              <span className="text-xs ml-2 opacity-75">Good connection</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CallingInterface;
