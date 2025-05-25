
import React from 'react';
import { ArrowLeft, FileText, AlertCircle, CheckCircle, XCircle, Scale, User } from 'lucide-react';

interface TermsPageProps {
  onBack: () => void;
}

const TermsPage: React.FC<TermsPageProps> = ({ onBack }) => {
  const sections = [
    {
      icon: User,
      title: 'User Responsibilities',
      items: [
        'Provide accurate account information',
        'Keep your password secure and confidential',
        'Use the service only for lawful purposes',
        'Respect other users and their privacy'
      ]
    },
    {
      icon: CheckCircle,
      title: 'Acceptable Use',
      items: [
        'Personal and non-commercial communication',
        'Sharing appropriate content and media',
        'Respecting intellectual property rights',
        'Following community guidelines'
      ]
    },
    {
      icon: XCircle,
      title: 'Prohibited Activities',
      items: [
        'Harassment, abuse, or threatening behavior',
        'Spam, phishing, or malicious content',
        'Impersonation or false identity',
        'Violation of laws or regulations'
      ]
    },
    {
      icon: Scale,
      title: 'Service Limitations',
      items: [
        'Service may be temporarily unavailable',
        'We reserve the right to suspend accounts',
        'Features may change or be discontinued',
        'Usage limits may apply'
      ]
    }
  ];

  return (
    <div className="h-full bg-gradient-to-br from-purple-50 via-white to-pink-50 overflow-y-auto animate-fade-in">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-6">
        <button 
          onClick={onBack}
          className="flex items-center text-white hover:text-gray-200 mb-4 transition-all duration-300 hover:scale-105 group"
        >
          <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform duration-300" />
          <span className="font-medium">Back to Help</span>
        </button>
        <div className="text-center">
          <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm animate-scale-in">
            <FileText className="w-10 h-10 text-purple-300" />
          </div>
          <h1 className="text-3xl font-bold mb-2 animate-fade-in">Terms & Conditions</h1>
          <p className="text-white/90 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Understanding our service agreement
          </p>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Introduction */}
        <div className="bg-white rounded-2xl p-6 shadow-lg animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Agreement Overview</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Welcome to ConnectWave! These terms and conditions outline the rules and regulations 
            for using our messaging platform. By accessing and using our service, you accept 
            these terms in full.
          </p>
          <div className="p-4 bg-purple-50 rounded-lg">
            <p className="text-sm text-purple-800">
              <strong>Effective Date:</strong> December 2024<br />
              <strong>Last Revised:</strong> December 2024
            </p>
          </div>
        </div>

        {/* Key Terms Sections */}
        <div className="space-y-6">
          {sections.map((section, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 animate-fade-in"
              style={{ animationDelay: `${0.4 + index * 0.1}s` }}
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl flex items-center justify-center mr-4">
                  <section.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">{section.title}</h3>
              </div>
              <ul className="space-y-3">
                {section.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-start">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-gray-600">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Important Notice */}
        <div className="bg-gradient-to-r from-yellow-100 to-orange-100 rounded-2xl p-6 animate-fade-in" style={{ animationDelay: '0.8s' }}>
          <div className="flex items-start">
            <AlertCircle className="w-6 h-6 text-yellow-600 mr-3 mt-1" />
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Important Notice</h3>
              <p className="text-gray-700 mb-3">
                These terms may be updated from time to time. We will notify you of any 
                significant changes through the app or via email. Continued use of the 
                service after changes constitutes acceptance of the new terms.
              </p>
              <div className="space-y-2 text-sm text-gray-600">
                <p>• Changes take effect immediately upon posting</p>
                <p>• You will be notified of material changes</p>
                <p>• Review terms regularly for updates</p>
              </div>
            </div>
          </div>
        </div>

        {/* Liability and Disclaimers */}
        <div className="bg-white rounded-2xl p-6 shadow-lg animate-fade-in" style={{ animationDelay: '0.9s' }}>
          <h3 className="text-xl font-bold text-gray-900 mb-4">Limitation of Liability</h3>
          <div className="space-y-3 text-gray-600">
            <p>
              ConnectWave provides the service "as is" without warranties of any kind. 
              We are not liable for any indirect, incidental, or consequential damages.
            </p>
            <p>
              Our maximum liability for any claims related to the service is limited 
              to the amount you paid for the service in the past 12 months.
            </p>
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-white rounded-2xl p-6 shadow-lg text-center animate-fade-in" style={{ animationDelay: '1s' }}>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Questions About These Terms?</h3>
          <p className="text-gray-600 mb-4">
            If you have any questions about these terms and conditions, please contact our legal team.
          </p>
          <button className="bg-gradient-to-r from-purple-500 to-pink-600 text-white px-6 py-3 rounded-xl font-medium hover:shadow-lg transition-all duration-300 hover:scale-105">
            Contact Legal Team
          </button>
        </div>

        {/* Footer */}
        <div className="text-center text-gray-500 text-sm animate-fade-in" style={{ animationDelay: '1.1s' }}>
          <p>© 2024 Neura Technologies. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};

export default TermsPage;
