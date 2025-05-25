
import React from 'react';
import { ArrowLeft, Shield, Eye, Lock, Database, Bell, Users, Globe } from 'lucide-react';

interface PrivacyPolicyPageProps {
  onBack: () => void;
}

const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({ onBack }) => {
  const sections = [
    {
      icon: Database,
      title: 'Information We Collect',
      content: [
        'Account information (name, email, phone number)',
        'Messages and media you send and receive',
        'Device information and usage statistics',
        'Location data (only when you choose to share it)'
      ]
    },
    {
      icon: Shield,
      title: 'How We Protect Your Data',
      content: [
        'End-to-end encryption for all messages',
        'Secure data centers with 24/7 monitoring',
        'Regular security audits and updates',
        'No access to your encrypted conversations'
      ]
    },
    {
      icon: Eye,
      title: 'How We Use Your Information',
      content: [
        'To provide and improve our messaging services',
        'To send important service notifications',
        'To prevent spam and abuse',
        'To comply with legal requirements'
      ]
    },
    {
      icon: Users,
      title: 'Information Sharing',
      content: [
        'We never sell your personal information',
        'Limited sharing with service providers',
        'Only when required by law',
        'With your explicit consent'
      ]
    }
  ];

  return (
    <div className="h-full bg-gradient-to-br from-blue-50 via-white to-indigo-50 overflow-y-auto animate-fade-in">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6">
        <button 
          onClick={onBack}
          className="flex items-center text-white hover:text-gray-200 mb-4 transition-all duration-300 hover:scale-105 group"
        >
          <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform duration-300" />
          <span className="font-medium">Back to Help</span>
        </button>
        <div className="text-center">
          <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm animate-scale-in">
            <Lock className="w-10 h-10 text-blue-300" />
          </div>
          <h1 className="text-3xl font-bold mb-2 animate-fade-in">Privacy Policy</h1>
          <p className="text-white/90 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Your privacy is our top priority
          </p>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Introduction */}
        <div className="bg-white rounded-2xl p-6 shadow-lg animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Our Commitment to Privacy</h2>
          <p className="text-gray-600 leading-relaxed">
            At ConnectWave, we understand that your privacy is paramount. This policy explains 
            how we collect, use, and protect your information when you use our messaging services. 
            We're committed to transparency and giving you control over your data.
          </p>
          <div className="mt-4 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Last updated:</strong> December 2024
            </p>
          </div>
        </div>

        {/* Privacy Sections */}
        <div className="space-y-6">
          {sections.map((section, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 animate-fade-in"
              style={{ animationDelay: `${0.4 + index * 0.1}s` }}
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center mr-4">
                  <section.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">{section.title}</h3>
              </div>
              <ul className="space-y-2">
                {section.content.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-start">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Your Rights */}
        <div className="bg-gradient-to-r from-green-100 to-blue-100 rounded-2xl p-6 animate-fade-in" style={{ animationDelay: '0.8s' }}>
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <Bell className="w-6 h-6 mr-2 text-green-600" />
            Your Rights
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <p className="font-medium text-gray-900">You have the right to:</p>
              <ul className="space-y-1 text-gray-600">
                <li>• Access your personal data</li>
                <li>• Correct inaccurate information</li>
                <li>• Delete your account and data</li>
                <li>• Export your data</li>
              </ul>
            </div>
            <div className="space-y-2">
              <p className="font-medium text-gray-900">Control features:</p>
              <ul className="space-y-1 text-gray-600">
                <li>• Manage privacy settings</li>
                <li>• Control message encryption</li>
                <li>• Opt out of data collection</li>
                <li>• Block unwanted contacts</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Contact */}
        <div className="bg-white rounded-2xl p-6 shadow-lg text-center animate-fade-in" style={{ animationDelay: '0.9s' }}>
          <Globe className="w-8 h-8 text-blue-600 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">Questions About Privacy?</h3>
          <p className="text-gray-600 mb-4">
            If you have any questions about this privacy policy or our data practices, 
            please don't hesitate to contact us.
          </p>
          <button className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6 py-3 rounded-xl font-medium hover:shadow-lg transition-all duration-300 hover:scale-105">
            Contact Privacy Team
          </button>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;
