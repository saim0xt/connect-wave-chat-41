
import React, { useState, useEffect } from 'react';
import { Phone, PhoneOff, Mic, MicOff, Video, VideoOff, Volume2, VolumeX, RotateCcw, Users, MessageSquare, X } from 'lucide-react';

interface CallingInterfaceProps {
  contact: {
    name: string;
    avatar?: string;
  };
  isVideo: boolean;
  isIncoming: boolean;
  onEndCall: () => void;
  onAcceptCall?: () => void;
  onDeclineCall?: () => void;
}

const CallingInterface: React.FC<CallingInterfaceProps> = ({
  contact,
  isVideo,
  isIncoming,
  onEndCall,
  onAcceptCall,
  onDeclineCall
}) => {
  const [isCallActive, setIsCallActive] = useState(!isIncoming);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoEnabled, setIsVideoEnabled] = useState(isVideo);
  const [isSpeakerOn, setIsSpeakerOn] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  const [showControls, setShowControls] = useState(true);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isCallActive) {
      interval = setInterval(() => {
        setCallDuration(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isCallActive]);

  useEffect(() => {
    if (isVideo) {
      const timer = setTimeout(() => {
        setShowControls(false);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [isVideo]);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAcceptCall = () => {
    setIsCallActive(true);
    onAcceptCall?.();
  };

  const handleEndCall = () => {
    setIsCallActive(false);
    onEndCall();
  };

  if (isIncoming && !isCallActive) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 flex flex-col items-center justify-center z-50 animate-fade-in">
        {/* Background Animation */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 animate-pulse"></div>
        
        {/* Contact Info */}
        <div className="relative z-10 text-center mb-12 animate-scale-in">
          <div className="w-32 h-32 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center mb-6 mx-auto shadow-2xl animate-pulse">
            <span className="text-4xl font-bold text-white">
              {contact.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
            </span>
          </div>
          
          <h1 className="text-3xl font-bold text-white mb-2">{contact.name}</h1>
          <p className="text-xl text-white/80 mb-2">
            Incoming {isVideo ? 'video' : 'voice'} call...
          </p>
          <div className="flex items-center justify-center space-x-2 animate-pulse">
            <div className="w-2 h-2 bg-white rounded-full"></div>
            <div className="w-2 h-2 bg-white rounded-full"></div>
            <div className="w-2 h-2 bg-white rounded-full"></div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="relative z-10 flex space-x-8">
          <button
            onClick={onDeclineCall}
            className="w-20 h-20 bg-red-500 rounded-full flex items-center justify-center text-white shadow-2xl hover:bg-red-600 transition-all duration-300 hover:scale-110 active:scale-95"
          >
            <PhoneOff className="w-8 h-8" />
          </button>
          
          <button
            onClick={handleAcceptCall}
            className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center text-white shadow-2xl hover:bg-green-600 transition-all duration-300 hover:scale-110 active:scale-95 animate-pulse"
          >
            <Phone className="w-8 h-8" />
          </button>
        </div>

        {/* Quick Actions */}
        <div className="relative z-10 flex space-x-4 mt-8">
          <button className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center text-white backdrop-blur-sm hover:bg-white/30 transition-all duration-300">
            <MessageSquare className="w-6 h-6" />
          </button>
          <button className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center text-white backdrop-blur-sm hover:bg-white/30 transition-all duration-300">
            <Users className="w-6 h-6" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`fixed inset-0 z-50 animate-fade-in ${
      isVideo 
        ? 'bg-black' 
        : 'bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900'
    }`}>
      
      {isVideo ? (
        // Video Call Interface
        <div className="relative h-full w-full">
          {/* Remote Video (Full Screen) */}
          <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
            <div className="w-48 h-48 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center shadow-2xl">
              <span className="text-6xl font-bold text-white">
                {contact.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
              </span>
            </div>
          </div>

          {/* Local Video (Picture-in-Picture) */}
          <div className="absolute top-6 right-6 w-32 h-48 bg-gradient-to-br from-gray-700 to-gray-800 rounded-2xl border-4 border-white/20 shadow-xl overflow-hidden">
            <div className="w-full h-full bg-gradient-to-r from-green-400 to-blue-500 flex items-center justify-center">
              <span className="text-2xl font-bold text-white">You</span>
            </div>
          </div>

          {/* Call Info Overlay */}
          <div className={`absolute top-6 left-6 bg-black/50 backdrop-blur-sm rounded-2xl p-4 text-white transition-opacity duration-300 ${
            showControls ? 'opacity-100' : 'opacity-0'
          }`}>
            <h2 className="text-xl font-bold">{contact.name}</h2>
            <p className="text-white/80">{formatDuration(callDuration)}</p>
          </div>

          {/* Video Controls */}
          <div className={`absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-4 transition-opacity duration-300 ${
            showControls ? 'opacity-100' : 'opacity-0'
          }`}>
            <button
              onClick={() => setIsMuted(!isMuted)}
              className={`w-14 h-14 rounded-full flex items-center justify-center text-white transition-all duration-300 hover:scale-110 active:scale-95 ${
                isMuted ? 'bg-red-500' : 'bg-white/20 backdrop-blur-sm'
              }`}
            >
              {isMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
            </button>

            <button
              onClick={() => setIsVideoEnabled(!isVideoEnabled)}
              className={`w-14 h-14 rounded-full flex items-center justify-center text-white transition-all duration-300 hover:scale-110 active:scale-95 ${
                !isVideoEnabled ? 'bg-red-500' : 'bg-white/20 backdrop-blur-sm'
              }`}
            >
              {isVideoEnabled ? <Video className="w-6 h-6" /> : <VideoOff className="w-6 h-6" />}
            </button>

            <button
              onClick={handleEndCall}
              className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center text-white shadow-2xl hover:bg-red-600 transition-all duration-300 hover:scale-110 active:scale-95"
            >
              <PhoneOff className="w-7 h-7" />
            </button>

            <button className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all duration-300 hover:scale-110 active:scale-95">
              <RotateCcw className="w-6 h-6" />
            </button>

            <button
              onClick={() => setIsSpeakerOn(!isSpeakerOn)}
              className={`w-14 h-14 rounded-full flex items-center justify-center text-white transition-all duration-300 hover:scale-110 active:scale-95 ${
                isSpeakerOn ? 'bg-blue-500' : 'bg-white/20 backdrop-blur-sm'
              }`}
            >
              {isSpeakerOn ? <Volume2 className="w-6 h-6" /> : <VolumeX className="w-6 h-6" />}
            </button>
          </div>

          {/* Tap to show/hide controls */}
          <button
            onClick={() => setShowControls(!showControls)}
            className="absolute inset-0 w-full h-full bg-transparent"
          />
        </div>
      ) : (
        // Voice Call Interface
        <div className="relative h-full w-full flex flex-col items-center justify-center">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 animate-pulse"></div>
          
          {/* Contact Info */}
          <div className="relative z-10 text-center mb-16 animate-scale-in">
            <div className="w-48 h-48 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center mb-8 mx-auto shadow-2xl animate-pulse">
              <span className="text-6xl font-bold text-white">
                {contact.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
              </span>
            </div>
            
            <h1 className="text-4xl font-bold text-white mb-4">{contact.name}</h1>
            <p className="text-2xl text-white/80 mb-4">{formatDuration(callDuration)}</p>
            <p className="text-lg text-white/60">Voice call in progress</p>
          </div>

          {/* Call Controls */}
          <div className="relative z-10 flex space-x-6">
            <button
              onClick={() => setIsMuted(!isMuted)}
              className={`w-16 h-16 rounded-full flex items-center justify-center text-white transition-all duration-300 hover:scale-110 active:scale-95 ${
                isMuted ? 'bg-red-500 shadow-red-500/50' : 'bg-white/20 backdrop-blur-sm'
              } shadow-2xl`}
            >
              {isMuted ? <MicOff className="w-7 h-7" /> : <Mic className="w-7 h-7" />}
            </button>

            <button
              onClick={handleEndCall}
              className="w-20 h-20 bg-red-500 rounded-full flex items-center justify-center text-white shadow-2xl shadow-red-500/50 hover:bg-red-600 transition-all duration-300 hover:scale-110 active:scale-95"
            >
              <PhoneOff className="w-8 h-8" />
            </button>

            <button
              onClick={() => setIsSpeakerOn(!isSpeakerOn)}
              className={`w-16 h-16 rounded-full flex items-center justify-center text-white transition-all duration-300 hover:scale-110 active:scale-95 ${
                isSpeakerOn ? 'bg-blue-500 shadow-blue-500/50' : 'bg-white/20 backdrop-blur-sm'
              } shadow-2xl`}
            >
              {isSpeakerOn ? <Volume2 className="w-7 h-7" /> : <VolumeX className="w-7 h-7" />}
            </button>
          </div>

          {/* Additional Actions */}
          <div className="relative z-10 flex space-x-4 mt-12">
            <button className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all duration-300 hover:scale-110 active:scale-95 shadow-xl">
              <MessageSquare className="w-6 h-6" />
            </button>
            <button className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all duration-300 hover:scale-110 active:scale-95 shadow-xl">
              <Users className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CallingInterface;
