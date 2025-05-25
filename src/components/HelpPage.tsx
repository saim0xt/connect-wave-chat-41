
import React, { useState } from 'react';
import { ArrowLeft, MessageCircle, Phone, Settings, Shield, Users, Heart, ChevronRight, Search, Book, FileText, Info, HelpCircle, Zap, Bug } from 'lucide-react';
import AboutPage from './AboutPage';
import PrivacyPolicyPage from './PrivacyPolicyPage';
import TermsPage from './TermsPage';

interface HelpPageProps {
  onBack: () => void;
}

const HelpPage: React.FC<HelpPageProps> = ({ onBack }) => {
  const [currentView, setCurrentView] = useState('main');
  const [searchQuery, setSearchQuery] = useState('');

  const helpSections = [
    {
      icon: MessageCircle,
      title: 'Messaging',
      description: 'Learn about sending messages, media, and more',
      gradient: 'from-blue-500 to-purple-600',
      items: [
        'How to send messages',
        'Sharing photos and videos',
        'Voice messages',
        'Message reactions',
        'Editing and deleting messages'
      ]
    },
    {
      icon: Phone,
      title: 'Voice & Video Calls',
      description: 'Everything about calling features',
      gradient: 'from-green-500 to-blue-500',
      items: [
        'Making voice calls',
        'Video calling',
        'Group calls',
        'Call quality settings',
        'Troubleshooting calls'
      ]
    },
    {
      icon: Users,
      title: 'Groups & Contacts',
      description: 'Managing your connections',
      gradient: 'from-purple-500 to-pink-500',
      items: [
        'Creating group chats',
        'Adding contacts',
        'Managing group settings',
        'Blocking users',
        'Contact sync'
      ]
    },
    {
      icon: Shield,
      title: 'Privacy & Security',
      description: 'Keep your conversations secure',
      gradient: 'from-red-500 to-orange-500',
      items: [
        'Two-factor authentication',
        'Privacy settings',
        'End-to-end encryption',
        'Blocking and reporting',
        'Account security'
      ]
    },
    {
      icon: Settings,
      title: 'App Settings',
      description: 'Customize your experience',
      gradient: 'from-gray-600 to-gray-800',
      items: [
        'Notification settings',
        'Theme and appearance',
        'Storage management',
        'Backup and restore',
        'Account settings'
      ]
    }
  ];

  const quickActions = [
    {
      icon: Info,
      title: 'About ConnectWave',
      description: 'Learn about our mission and features',
      action: () => setCurrentView('about'),
      color: 'text-blue-600 bg-blue-100'
    },
    {
      icon: Shield,
      title: 'Privacy Policy',
      description: 'How we protect your data',
      action: () => setCurrentView('privacy'),
      color: 'text-green-600 bg-green-100'
    },
    {
      icon: FileText,
      title: 'Terms & Conditions',
      description: 'Service agreement and guidelines',
      action: () => setCurrentView('terms'),
      color: 'text-purple-600 bg-purple-100'
    },
    {
      icon: Bug,
      title: 'Report a Bug',
      description: 'Help us improve the app',
      action: () => console.log('Report bug'),
      color: 'text-red-600 bg-red-100'
    }
  ];

  const faqs = [
    {
      question: 'How do I backup my messages?',
      answer: 'Go to Settings > Storage > Backup to enable automatic message backup to your device or cloud storage.'
    },
    {
      question: 'Can I use ConnectWave on multiple devices?',
      answer: 'Yes! You can use ConnectWave on multiple devices by signing in with the same account. Your messages will sync across all devices.'
    },
    {
      question: 'How do I change my notification settings?',
      answer: 'Navigate to Settings > Notifications to customize your notification preferences for messages, calls, and groups.'
    },
    {
      question: 'Is my data encrypted?',
      answer: 'Yes, all messages are protected with end-to-end encryption, ensuring only you and the recipient can read your conversations.'
    }
  ];

  if (currentView === 'about') {
    return <AboutPage onBack={() => setCurrentView('main')} />;
  }

  if (currentView === 'privacy') {
    return <PrivacyPolicyPage onBack={() => setCurrentView('main')} />;
  }

  if (currentView === 'terms') {
    return <TermsPage onBack={() => setCurrentView('main')} />;
  }

  return (
    <div className="h-full bg-gradient-to-br from-blue-50 via-white to-indigo-50 overflow-y-auto animate-fade-in">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-6">
        <button 
          onClick={onBack}
          className="flex items-center text-white hover:text-gray-200 mb-4 transition-all duration-300 hover:scale-105 group"
        >
          <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform duration-300" />
          <span className="font-medium">Back to Settings</span>
        </button>
        <div className="text-center">
          <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm animate-scale-in">
            <HelpCircle className="w-10 h-10" />
          </div>
          <h1 className="text-3xl font-bold mb-2 animate-fade-in">Help & Support</h1>
          <p className="text-white/90 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Find answers and get the help you need
          </p>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Search */}
        <div className="relative animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <Search className="absolute left-4 top-4 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search help articles..."
            className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl border-2 border-gray-100 focus:border-blue-500 focus:outline-none transition-all shadow-sm"
          />
        </div>

        {/* Quick Actions */}
        <div className="animate-fade-in" style={{ animationDelay: '0.4s' }}>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Access</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {quickActions.map((action, index) => (
              <button
                key={index}
                onClick={action.action}
                className="bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 text-left group animate-fade-in"
                style={{ animationDelay: `${0.5 + index * 0.1}s` }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${action.color}`}>
                      <action.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">{action.title}</h3>
                      <p className="text-sm text-gray-600">{action.description}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-gray-600 transition-colors" />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Help Categories */}
        <div className="animate-fade-in" style={{ animationDelay: '0.6s' }}>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Help Categories</h2>
          <div className="space-y-4">
            {helpSections.map((section, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 overflow-hidden group animate-fade-in"
                style={{ animationDelay: `${0.7 + index * 0.1}s` }}
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className={`w-12 h-12 bg-gradient-to-r ${section.gradient} rounded-xl flex items-center justify-center`}>
                        <section.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900">{section.title}</h3>
                        <p className="text-sm text-gray-600">{section.description}</p>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-gray-600 transition-all duration-300 group-hover:translate-x-1" />
                  </div>
                  
                  <div className="space-y-2">
                    {section.items.map((item, itemIndex) => (
                      <button
                        key={itemIndex}
                        className="w-full text-left p-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
                      >
                        • {item}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ Section */}
        <div className="animate-fade-in" style={{ animationDelay: '1s' }}>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <details 
                key={index}
                className="bg-white rounded-xl shadow-md group animate-fade-in"
                style={{ animationDelay: `${1.1 + index * 0.1}s` }}
              >
                <summary className="p-4 cursor-pointer font-medium text-gray-900 hover:bg-gray-50 rounded-xl transition-colors list-none">
                  <div className="flex items-center justify-between">
                    <span>{faq.question}</span>
                    <ChevronRight className="w-5 h-5 text-gray-400 transform group-open:rotate-90 transition-transform" />
                  </div>
                </summary>
                <div className="px-4 pb-4 text-gray-600">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>

        {/* Contact Support */}
        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl p-6 text-white text-center animate-fade-in" style={{ animationDelay: '1.5s' }}>
          <Heart className="w-8 h-8 mx-auto mb-3 text-red-300" />
          <h3 className="text-xl font-bold mb-2">Still Need Help?</h3>
          <p className="text-white/90 mb-4">
            Can't find what you're looking for? Our support team is here to help!
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button className="bg-white/20 text-white px-6 py-3 rounded-xl font-medium hover:bg-white/30 transition-all duration-300 hover:scale-105">
              Chat with Support
            </button>
            <button className="bg-white text-blue-600 px-6 py-3 rounded-xl font-medium hover:shadow-lg transition-all duration-300 hover:scale-105">
              Email Support
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpPage;
