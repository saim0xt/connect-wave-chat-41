
import React, { useState } from 'react';
import { ArrowLeft, Heart, MessageCircle, FileText, Shield, HelpCircle, ExternalLink, Star, Search } from 'lucide-react';

interface HelpPageProps {
  onBack: () => void;
}

const HelpPage: React.FC<HelpPageProps> = ({ onBack }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);

  const faqItems = [
    {
      id: 1,
      question: "How do I change my profile picture?",
      answer: "Go to Settings > Profile > Tap on your profile picture > Select 'Change Photo' > Choose from gallery or take a new photo."
    },
    {
      id: 2,
      question: "Can I backup my chat history?",
      answer: "Yes! Go to Settings > Chats > Chat Backup > Enable automatic backup to your cloud storage."
    },
    {
      id: 3,
      question: "How do I enable two-factor authentication?",
      answer: "Navigate to Settings > Security > Two-Step Verification > Follow the setup process to secure your account."
    },
    {
      id: 4,
      question: "How do I report inappropriate content?",
      answer: "Long press on any message > Select 'Report' > Choose the reason > Submit. We review all reports within 24 hours."
    },
    {
      id: 5,
      question: "Can I use the app on multiple devices?",
      answer: "Yes, ConnectWave supports multi-device usage. Your messages sync across all logged-in devices."
    }
  ];

  const filteredFAQ = faqItems.filter(item =>
    item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="h-full bg-gradient-to-br from-purple-50 via-pink-50 to-rose-100 overflow-y-auto animate-fade-in">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-500 via-pink-500 to-rose-600 text-white p-6 relative overflow-hidden">
        <div className="relative z-10">
          <button 
            onClick={onBack}
            className="flex items-center text-white/90 hover:text-white mb-4 transition-all duration-300 hover:scale-105 group"
          >
            <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform duration-300" />
            <span className="font-medium">Back to Settings</span>
          </button>
          <div className="animate-fade-in">
            <h1 className="text-3xl font-bold mb-2 flex items-center">
              <Heart className="w-8 h-8 mr-3" />
              Help & Feedback
            </h1>
            <p className="text-white/90 text-lg">Get support and share your thoughts</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-6">
        {/* Search FAQ */}
        <div className="bg-white rounded-2xl p-6 shadow-lg animate-fade-in">
          <div className="relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search frequently asked questions..."
              className="w-full pl-11 pr-4 py-3 bg-gray-50 rounded-xl border focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
            />
          </div>
        </div>

        {/* FAQ Section */}
        <div className="bg-white rounded-2xl p-6 shadow-lg animate-fade-in">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <HelpCircle className="w-6 h-6 text-purple-600 mr-2" />
            Frequently Asked Questions
          </h2>
          
          <div className="space-y-3">
            {filteredFAQ.map((item) => (
              <div key={item.id} className="border border-gray-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => setExpandedFAQ(expandedFAQ === item.id ? null : item.id)}
                  className="w-full p-4 text-left hover:bg-gray-50 transition-colors flex items-center justify-between"
                >
                  <span className="font-medium text-gray-900">{item.question}</span>
                  <div className={`transform transition-transform duration-200 ${expandedFAQ === item.id ? 'rotate-180' : ''}`}>
                    <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </button>
                {expandedFAQ === item.id && (
                  <div className="px-4 pb-4 text-gray-600 animate-fade-in">
                    {item.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Contact Support */}
        <div className="bg-white rounded-2xl p-6 shadow-lg animate-fade-in">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <MessageCircle className="w-6 h-6 text-blue-600 mr-2" />
            Contact Support
          </h2>
          
          <div className="space-y-3">
            <button className="w-full bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 text-blue-700 px-6 py-4 rounded-xl font-semibold hover:bg-blue-50 hover:border-blue-300 transition-all duration-300 hover:scale-105 shadow-md flex items-center justify-between">
              <span>📧 Email Support</span>
              <ExternalLink className="w-5 h-5" />
            </button>
            <button className="w-full bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 text-green-700 px-6 py-4 rounded-xl font-semibold hover:bg-green-50 hover:border-green-300 transition-all duration-300 hover:scale-105 shadow-md flex items-center justify-between">
              <span>💬 Live Chat</span>
              <ExternalLink className="w-5 h-5" />
            </button>
            <button className="w-full bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200 text-purple-700 px-6 py-4 rounded-xl font-semibold hover:bg-purple-50 hover:border-purple-300 transition-all duration-300 hover:scale-105 shadow-md flex items-center justify-between">
              <span>📞 Phone Support</span>
              <ExternalLink className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Feedback */}
        <div className="bg-white rounded-2xl p-6 shadow-lg animate-fade-in">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <Star className="w-6 h-6 text-yellow-600 mr-2" />
            Share Your Feedback
          </h2>
          
          <div className="space-y-4">
            <textarea
              placeholder="Tell us what you think about ConnectWave..."
              className="w-full h-32 p-4 bg-gray-50 rounded-xl border focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none transition-all"
            />
            <div className="flex space-x-3">
              <button className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-xl transition-all duration-300 hover:scale-105">
                Send Feedback
              </button>
              <button className="flex-1 bg-gradient-to-r from-yellow-400 to-orange-400 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-xl transition-all duration-300 hover:scale-105">
                Rate App
              </button>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="bg-white rounded-2xl p-6 shadow-lg animate-fade-in">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <FileText className="w-6 h-6 text-indigo-600 mr-2" />
            Quick Links
          </h2>
          
          <div className="space-y-3">
            <button className="w-full text-left p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors flex items-center justify-between">
              <span className="font-medium text-gray-900">Privacy Policy</span>
              <ExternalLink className="w-5 h-5 text-gray-400" />
            </button>
            <button className="w-full text-left p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors flex items-center justify-between">
              <span className="font-medium text-gray-900">Terms of Service</span>
              <ExternalLink className="w-5 h-5 text-gray-400" />
            </button>
            <button className="w-full text-left p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors flex items-center justify-between">
              <span className="font-medium text-gray-900">Community Guidelines</span>
              <ExternalLink className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpPage;
