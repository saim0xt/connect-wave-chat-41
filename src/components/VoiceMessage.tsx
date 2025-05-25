
import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2 } from 'lucide-react';

interface VoiceMessageProps {
  duration: number;
  audioUrl?: string;
  waveform?: number[];
  isOwnMessage?: boolean;
}

const VoiceMessage: React.FC<VoiceMessageProps> = ({ 
  duration, 
  audioUrl, 
  waveform = [],
  isOwnMessage = false 
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (audioRef.current) {
      const audio = audioRef.current;
      
      const updateTime = () => setCurrentTime(audio.currentTime);
      const handleEnd = () => {
        setIsPlaying(false);
        setCurrentTime(0);
      };
      
      audio.addEventListener('timeupdate', updateTime);
      audio.addEventListener('ended', handleEnd);
      
      return () => {
        audio.removeEventListener('timeupdate', updateTime);
        audio.removeEventListener('ended', handleEnd);
      };
    }
  }, [audioUrl]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className={`flex items-center space-x-3 p-3 rounded-lg ${
      isOwnMessage ? 'bg-blue-100' : 'bg-gray-100'
    } min-w-[200px]`}>
      <button
        onClick={togglePlay}
        className={`p-2 rounded-full transition-colors ${
          isOwnMessage 
            ? 'bg-blue-500 hover:bg-blue-600 text-white' 
            : 'bg-gray-500 hover:bg-gray-600 text-white'
        }`}
      >
        {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
      </button>
      
      <div className="flex-1">
        <div className="flex items-center space-x-2 mb-1">
          <Volume2 className="w-4 h-4 text-gray-600" />
          <span className="text-sm font-medium text-gray-700">Voice message</span>
        </div>
        
        {/* Waveform visualization */}
        <div className="flex items-center space-x-1 h-6 mb-1">
          {waveform.length > 0 ? (
            waveform.map((height, index) => (
              <div
                key={index}
                className={`w-1 rounded-full transition-colors ${
                  (index / waveform.length) * 100 <= progress
                    ? isOwnMessage ? 'bg-blue-600' : 'bg-gray-600'
                    : 'bg-gray-300'
                }`}
                style={{ height: `${Math.max(2, height * 20)}px` }}
              />
            ))
          ) : (
            // Fallback progress bar
            <div className="flex-1 bg-gray-300 rounded-full h-2">
              <div 
                className={`h-2 rounded-full transition-all ${
                  isOwnMessage ? 'bg-blue-600' : 'bg-gray-600'
                }`}
                style={{ width: `${progress}%` }}
              />
            </div>
          )}
        </div>
        
        <div className="flex justify-between text-xs text-gray-500">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>
      
      {audioUrl && (
        <audio ref={audioRef} src={audioUrl} preload="metadata" />
      )}
    </div>
  );
};

export default VoiceMessage;
