
import React, { useState, useEffect } from 'react';
import { Phone, PhoneOff, Mic, MicOff, Video, VideoOff, Volume2, VolumeX, RotateCcw, MessageSquare, UserPlus, Pause, Play, Speaker, SpeakerX, Camera, CameraOff, Settings } from 'lucide-react';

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
  const [showParticipants, setShowParticipants] = useState(false);
  const [cameraFacing, setCameraFacing] = useState<'front' | 'back'>('front');
  const [callQuality, setCallQuality] = useState<'excellent' | 'good' | 'poor'>('good');
  const [networkStrength, setNetworkStrength] = useState(4);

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

  // Simulate network quality changes
  useEffect(() => {
    if (callStatus === 'connected') {
      const qualityInterval = setInterval(() => {
        const qualities: Array<'excellent' | 'good' | 'poor'> = ['excellent', 'good', 'poor'];
        setCallQuality(qualities[Math.floor(Math.random() * qualities.length)]);
        setNetworkStrength(Math.floor(Math.random() * 5) + 1);
      }, 10000);
      return () => clearInterval(qualityInterval);
    }
  }, [callStatus]);

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAccept = () => {
    console.log('Call accepted');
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

  const getQualityColor = () => {
    switch (callQuality) {
      case 'excellent':
        return 'text-green-400';
      case 'good':
        return 'text-yellow-400';
      case 'poor':
        return 'text-red-400';
      default:
        return 'text-gray-400';
    }
  };

  const toggleCamera = () => {
    setIsVideoEnabled(!isVideoEnabled);
    console.log('Camera toggled:', !isVideoEnabled);
  };

  const switchCamera = () => {
    setCameraFacing(cameraFacing === 'front' ? 'back' : 'front');
    console.log('Camera switched to:', cameraFacing === 'front' ? 'back' : 'front');
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
    console.log('Microphone toggled:', !isMuted ? 'muted' : 'unmuted');
  };

  const toggleSpeaker = () => {
    setIsSpeakerOn(!isSpeakerOn);
    console.log('Speaker toggled:', !isSpeakerOn ? 'on' : 'off');
  };

  const toggleHold = () => {
    setIsOnHold(!isOnHold);
    console.log('Call hold toggled:', !isOnHold ? 'on hold' : 'resumed');
  };

  const addParticipant = () => {
    console.log('Add participant to call');
    setShowParticipants(true);
  };

  const sendMessage = () => {
    console.log('Send message during call');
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

      {/* Header with Call Info */}
      <div className="relative z-10 p-6 text-center">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${
              callStatus === 'connected' ? 'bg-green-400 animate-pulse' : 'bg-gray-400'
            }`}></div>
            <span className="text-sm opacity-75">{getStatusText()}</span>
          </div>
          
          {callStatus === 'connected' && (
            <div className="flex items-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className={`w-1 h-3 rounded-full ${
                    i < networkStrength ? 'bg-green-400' : 'bg-gray-600'
                  }`}
                />
              ))}
              <span className={`text-xs ml-2 ${getQualityColor()}`}>
                {callQuality}
              </span>
            </div>
          )}
        </div>

        {/* Incoming Call Animation */}
        {callStatus === 'ringing' && isIncoming && (
          <div className="mb-4">
            <div className="w-4 h-4 bg-green-400 rounded-full mx-auto animate-ping"></div>
          </div>
        )}
      </div>

      {/* Contact Info & Video Area */}
      <div className="flex-1 flex flex-col items-center justify-center relative z-10 px-6">
        {isVideo && callStatus === 'connected' ? (
          <div className="w-full max-w-lg">
            {/* Main Video Area */}
            <div className="w-full h-80 bg-gray-900 rounded-3xl mb-6 relative overflow-hidden shadow-2xl">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  {isVideoEnabled ? (
                    <div className="w-full h-full bg-gradient-to-br from-purple-600 to-blue-600 rounded-3xl flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3">
                          <span className="text-2xl font-bold">
                            {contact.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                          </span>
                        </div>
                        <p className="text-sm opacity-75">Video connecting...</p>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center">
                      <CameraOff className="w-16 h-16 mx-auto mb-4 opacity-50" />
                      <p className="text-sm opacity-75">Camera is off</p>
                    </div>
                  )}
                </div>
              </div>
              
              {/* Self video preview */}
              <div className="absolute top-4 right-4 w-28 h-36 bg-gray-800 rounded-xl border-2 border-white/20 overflow-hidden">
                <div className="w-full h-full flex items-center justify-center">
                  {isVideoEnabled ? (
                    <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-blue-500 rounded-full"></div>
                  ) : (
                    <CameraOff className="w-6 h-6 opacity-50" />
                  )}
                </div>
                {/* Camera switch button */}
                <button
                  onClick={switchCamera}
                  className="absolute bottom-2 right-2 w-6 h-6 bg-black/50 rounded-full flex items-center justify-center"
                >
                  <RotateCcw className="w-3 h-3" />
                </button>
              </div>

              {/* Video controls overlay */}
              <div className="absolute bottom-4 left-4 right-4 flex justify-center">
                <div className="flex space-x-2">
                  <button
                    onClick={toggleCamera}
                    className={`p-2 rounded-full ${
                      isVideoEnabled ? 'bg-white/20' : 'bg-red-500'
                    } transition-colors`}
                  >
                    {isVideoEnabled ? <Video className="w-4 h-4" /> : <VideoOff className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center mb-8">
            <div className="w-36 h-36 bg-gradient-to-r from-purple-500 via-blue-500 to-indigo-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl relative">
              <span className="text-4xl font-bold">
                {contact.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
              </span>
              {callStatus === 'ringing' && (
                <div className="absolute inset-0 rounded-full border-4 border-white/30 animate-ping"></div>
              )}
            </div>
            <h2 className="text-2xl font-bold mb-2">{contact.name}</h2>
            <p className="text-lg opacity-75">{getStatusText()}</p>
          </div>
        )}

        {/* Call Status Indicators */}
        {callStatus === 'connected' && (
          <div className="flex items-center space-x-6 mb-8">
            {isMuted && (
              <div className="flex items-center space-x-2 bg-red-500/20 px-3 py-1 rounded-full border border-red-500/30">
                <MicOff className="w-4 h-4" />
                <span className="text-sm">Muted</span>
              </div>
            )}
            {isOnHold && (
              <div className="flex items-center space-x-2 bg-yellow-500/20 px-3 py-1 rounded-full border border-yellow-500/30">
                <Pause className="w-4 h-4" />
                <span className="text-sm">On Hold</span>
              </div>
            )}
            {!isVideoEnabled && isVideo && (
              <div className="flex items-center space-x-2 bg-gray-500/20 px-3 py-1 rounded-full border border-gray-500/30">
                <VideoOff className="w-4 h-4" />
                <span className="text-sm">Video Off</span>
              </div>
            )}
            {isSpeakerOn && (
              <div className="flex items-center space-x-2 bg-blue-500/20 px-3 py-1 rounded-full border border-blue-500/30">
                <Volume2 className="w-4 h-4" />
                <span className="text-sm">Speaker On</span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Enhanced Call Controls */}
      <div className="relative z-10 p-6">
        {isIncoming && callStatus === 'ringing' ? (
          // Incoming call buttons
          <div className="space-y-6">
            <div className="flex items-center justify-center space-x-12">
              <button
                onClick={onDeclineCall}
                className="w-18 h-18 bg-red-500 rounded-full flex items-center justify-center hover:bg-red-600 transition-all duration-300 hover:scale-110 shadow-2xl"
              >
                <PhoneOff className="w-8 h-8" />
              </button>
              <button
                onClick={handleAccept}
                className="w-18 h-18 bg-green-500 rounded-full flex items-center justify-center hover:bg-green-600 transition-all duration-300 hover:scale-110 shadow-2xl animate-pulse"
              >
                <Phone className="w-8 h-8" />
              </button>
            </div>
            <div className="flex justify-center space-x-4">
              <button className="p-3 bg-white/20 rounded-full hover:bg-white/30 transition-colors">
                <MessageSquare className="w-5 h-5" />
              </button>
              <button className="p-3 bg-white/20 rounded-full hover:bg-white/30 transition-colors">
                <UserPlus className="w-5 h-5" />
              </button>
            </div>
          </div>
        ) : (
          // Active call controls
          <div className="space-y-6">
            {/* Primary Controls */}
            <div className="flex items-center justify-center space-x-4">
              <button
                onClick={toggleMute}
                className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg ${
                  isMuted ? 'bg-red-500 hover:bg-red-600' : 'bg-white/20 hover:bg-white/30'
                }`}
              >
                {isMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
              </button>

              {isVideo && (
                <button
                  onClick={toggleCamera}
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
                onClick={toggleSpeaker}
                className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg ${
                  isSpeakerOn ? 'bg-blue-500 hover:bg-blue-600' : 'bg-white/20 hover:bg-white/30'
                }`}
              >
                {isSpeakerOn ? <Volume2 className="w-6 h-6" /> : <VolumeX className="w-6 h-6" />}
              </button>

              {callStatus === 'connected' && (
                <button
                  onClick={toggleHold}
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
                <button 
                  onClick={sendMessage}
                  className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-all duration-300 hover:scale-110"
                >
                  <MessageSquare className="w-5 h-5" />
                </button>
                
                <button 
                  onClick={addParticipant}
                  className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-all duration-300 hover:scale-110"
                >
                  <UserPlus className="w-5 h-5" />
                </button>

                {isVideo && (
                  <button 
                    onClick={switchCamera}
                    className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-all duration-300 hover:scale-110"
                  >
                    <RotateCcw className="w-5 h-5" />
                  </button>
                )}

                <button className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-all duration-300 hover:scale-110">
                  <Settings className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Call Quality Indicator */}
        {callStatus === 'connected' && (
          <div className="flex items-center justify-center mt-4">
            <div className="flex items-center space-x-2 bg-black/20 px-3 py-1 rounded-full">
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className={`w-1 h-3 rounded-full transition-colors ${
                      i < networkStrength 
                        ? callQuality === 'excellent' 
                          ? 'bg-green-400' 
                          : callQuality === 'good' 
                            ? 'bg-yellow-400' 
                            : 'bg-red-400'
                        : 'bg-gray-600'
                    }`}
                  />
                ))}
              </div>
              <span className={`text-xs ${getQualityColor()}`}>
                {callQuality} connection
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CallingInterface;
