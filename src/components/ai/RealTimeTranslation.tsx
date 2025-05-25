
import React, { useState } from 'react';
import { Globe, Volume2, Copy, Languages } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Badge } from '../ui/badge';

interface TranslatedMessage {
  original: string;
  translated: string;
  originalLanguage: string;
  targetLanguage: string;
  confidence: number;
}

const RealTimeTranslation: React.FC = () => {
  const [showTranslation, setShowTranslation] = useState(false);
  const [autoTranslate, setAutoTranslate] = useState(true);
  const [targetLanguage, setTargetLanguage] = useState('en');
  const [translatedMessages] = useState<TranslatedMessage[]>([
    {
      original: "Hola, ¿cómo estás?",
      translated: "Hello, how are you?",
      originalLanguage: "Spanish",
      targetLanguage: "English",
      confidence: 98
    },
    {
      original: "Bonjour mon ami",
      translated: "Hello my friend",
      originalLanguage: "French",
      targetLanguage: "English",
      confidence: 95
    }
  ]);

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'es', name: 'Spanish' },
    { code: 'fr', name: 'French' },
    { code: 'de', name: 'German' },
    { code: 'it', name: 'Italian' },
    { code: 'pt', name: 'Portuguese' },
    { code: 'ru', name: 'Russian' },
    { code: 'ja', name: 'Japanese' },
    { code: 'ko', name: 'Korean' },
    { code: 'zh', name: 'Chinese' }
  ];

  const handlePlayAudio = (text: string) => {
    console.log('Playing audio for:', text);
    // TODO: Implement text-to-speech
  };

  const handleCopyText = (text: string) => {
    navigator.clipboard.writeText(text);
    console.log('Copied translation:', text);
  };

  return (
    <Dialog open={showTranslation} onOpenChange={setShowTranslation}>
      <DialogTrigger asChild>
        <button className="p-2 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-lg hover:shadow-lg transition-all duration-200">
          <Globe className="w-5 h-5" />
        </button>
      </DialogTrigger>
      <DialogContent className="max-w-md h-[70vh] p-0 flex flex-col">
        <DialogHeader className="p-4 border-b flex-shrink-0">
          <DialogTitle className="flex items-center space-x-2">
            <Languages className="w-5 h-5 text-green-500" />
            <span>Real-Time Translation</span>
          </DialogTitle>
        </DialogHeader>
        
        <div className="flex-1 flex flex-col">
          {/* Settings */}
          <div className="p-4 border-b space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">Auto-translate messages</span>
              <button
                onClick={() => setAutoTranslate(!autoTranslate)}
                className={`w-10 h-6 rounded-full transition-colors ${
                  autoTranslate ? 'bg-green-500' : 'bg-gray-300'
                }`}
              >
                <div className={`w-4 h-4 bg-white rounded-full transition-transform ${
                  autoTranslate ? 'translate-x-5' : 'translate-x-1'
                } mt-1`} />
              </button>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Translate to:
              </label>
              <select
                value={targetLanguage}
                onChange={(e) => setTargetLanguage(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                {languages.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Translation History */}
          <div className="flex-1 overflow-y-auto p-4">
            <h3 className="text-sm font-semibold text-gray-800 mb-3">Recent Translations</h3>
            <div className="space-y-3">
              {translatedMessages.map((msg, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-3 space-y-2">
                  {/* Original Message */}
                  <div className="bg-gray-50 p-2 rounded">
                    <div className="flex items-center justify-between mb-1">
                      <Badge variant="outline" className="text-xs">
                        {msg.originalLanguage}
                      </Badge>
                      <div className="flex items-center space-x-1">
                        <button
                          onClick={() => handlePlayAudio(msg.original)}
                          className="text-gray-400 hover:text-gray-600"
                        >
                          <Volume2 className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => handleCopyText(msg.original)}
                          className="text-gray-400 hover:text-gray-600"
                        >
                          <Copy className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                    <p className="text-sm text-gray-700">{msg.original}</p>
                  </div>

                  {/* Translated Message */}
                  <div className="bg-green-50 p-2 rounded">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center space-x-2">
                        <Badge className="bg-green-100 text-green-800 text-xs">
                          {msg.targetLanguage}
                        </Badge>
                        <span className="text-xs text-gray-500">{msg.confidence}% accurate</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <button
                          onClick={() => handlePlayAudio(msg.translated)}
                          className="text-gray-400 hover:text-gray-600"
                        >
                          <Volume2 className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => handleCopyText(msg.translated)}
                          className="text-gray-400 hover:text-gray-600"
                        >
                          <Copy className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                    <p className="text-sm text-gray-700 font-medium">{msg.translated}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default RealTimeTranslation;
