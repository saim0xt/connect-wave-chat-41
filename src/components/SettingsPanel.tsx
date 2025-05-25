import React, { useState } from 'react';
import { User, Bell, Lock, Image, HardDrive, Users, Heart, Shield, Moon, Volume, ArrowLeft, Mail, Globe, FileText, ChevronRight } from 'lucide-react';

const SettingsPanel = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [currentView, setCurrentView] = useState('main');

  const settingsCategories = [
    {
      title: 'Account',
      items: [
        {
          icon: User,
          label: 'Profile',
          description: 'Name, about, phone number'
        },
        {
          icon: Shield,
          label: 'Privacy',
          description: 'Block contacts, last seen'
        },
        {
          icon: Lock,
          label: 'Security',
          description: 'Two-step verification'
        }
      ]
    },
    {
      title: 'Chats',
      items: [
        {
          icon: Image,
          label: 'Chat Wallpaper',
          description: 'Customize your chat background'
        },
        {
          icon: Moon,
          label: 'Dark Mode',
          description: 'Switch to dark theme',
          toggle: true,
          value: darkMode,
          onChange: setDarkMode
        },
        {
          icon: HardDrive,
          label: 'Storage',
          description: 'Manage local storage'
        }
      ]
    },
    {
      title: 'Notifications',
      items: [
        {
          icon: Bell,
          label: 'Message Notifications',
          description: 'Sound, vibration, popup',
          toggle: true,
          value: notifications,
          onChange: setNotifications
        },
        {
          icon: Volume,
          label: 'Call Notifications',
          description: 'Ringtone and vibration'
        },
        {
          icon: Users,
          label: 'Group Notifications',
          description: 'Group message settings'
        }
      ]
    },
    {
      title: 'Support',
      items: [
        {
          icon: Heart,
          label: 'Help & Feedback',
          description: 'FAQ, contact us, privacy policy',
          onClick: () => setCurrentView('help')
        }
      ]
    }
  ];

  if (currentView === 'help') {
    return (
      <div className="h-full bg-white overflow-y-auto">
        <div className="bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 text-white p-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 animate-pulse"></div>
          <div className="relative z-10">
            <button 
              onClick={() => setCurrentView('main')}
              className="flex items-center text-white/90 hover:text-white mb-4 transition-all duration-300 hover:scale-105 group"
            >
              <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform duration-300" />
              <span className="font-medium">Back to Settings</span>
            </button>
            <div className="animate-fade-in">
              <h1 className="text-3xl font-bold mb-2">Help & Feedback</h1>
              <p className="text-white/90 text-lg">We're here to help you every step of the way</p>
            </div>
          </div>
          <div className="absolute -right-20 -top-20 w-40 h-40 bg-white/10 rounded-full animate-pulse"></div>
          <div className="absolute -left-10 -bottom-10 w-32 h-32 bg-white/5 rounded-full animate-pulse delay-300"></div>
        </div>
        
        <div className="p-6 space-y-8">
          <div className="grid gap-6">
            <div 
              onClick={() => setCurrentView('about')}
              className="group cursor-pointer bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 rounded-2xl p-6 hover:from-blue-100 hover:via-indigo-100 hover:to-purple-100 transition-all duration-500 hover:scale-105 hover:shadow-xl border border-blue-100/50 backdrop-blur-sm animate-fade-in"
              style={{ animationDelay: '0.1s' }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <FileText className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-700 transition-colors duration-300">About ConnectWave</h3>
                    <p className="text-gray-600 group-hover:text-gray-700">Learn about our mission, features, and vision</p>
                  </div>
                </div>
                <ChevronRight className="w-6 h-6 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all duration-300" />
              </div>
            </div>
            
            <div 
              onClick={() => setCurrentView('privacy')}
              className="group cursor-pointer bg-gradient-to-br from-emerald-50 via-green-50 to-teal-50 rounded-2xl p-6 hover:from-emerald-100 hover:via-green-100 hover:to-teal-100 transition-all duration-500 hover:scale-105 hover:shadow-xl border border-emerald-100/50 backdrop-blur-sm animate-fade-in"
              style={{ animationDelay: '0.2s' }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 via-green-500 to-teal-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <Shield className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-emerald-700 transition-colors duration-300">Privacy Policy</h3>
                    <p className="text-gray-600 group-hover:text-gray-700">Your privacy and data protection details</p>
                  </div>
                </div>
                <ChevronRight className="w-6 h-6 text-gray-400 group-hover:text-emerald-600 group-hover:translate-x-1 transition-all duration-300" />
              </div>
            </div>
            
            <div 
              onClick={() => setCurrentView('terms')}
              className="group cursor-pointer bg-gradient-to-br from-violet-50 via-purple-50 to-fuchsia-50 rounded-2xl p-6 hover:from-violet-100 hover:via-purple-100 hover:to-fuchsia-100 transition-all duration-500 hover:scale-105 hover:shadow-xl border border-violet-100/50 backdrop-blur-sm animate-fade-in"
              style={{ animationDelay: '0.3s' }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-violet-500 via-purple-500 to-fuchsia-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <Globe className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-violet-700 transition-colors duration-300">Terms & Conditions</h3>
                    <p className="text-gray-600 group-hover:text-gray-700">Usage guidelines and community standards</p>
                  </div>
                </div>
                <ChevronRight className="w-6 h-6 text-gray-400 group-hover:text-violet-600 group-hover:translate-x-1 transition-all duration-300" />
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-orange-50 via-red-50 to-pink-50 rounded-2xl p-8 border border-orange-100/50 backdrop-blur-sm animate-fade-in shadow-lg" style={{ animationDelay: '0.4s' }}>
            <div className="flex items-start space-x-6">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 via-red-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-xl flex-shrink-0 animate-pulse">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Need Support?</h3>
                <p className="text-gray-700 mb-6 text-lg leading-relaxed">
                  Our dedicated support team is available 24/7 to assist you. We typically respond within 2 hours and are committed to resolving your concerns quickly.
                </p>
                <div className="space-y-4">
                  <button className="w-full bg-gradient-to-r from-orange-500 via-red-500 to-pink-600 text-white px-6 py-4 rounded-xl text-lg font-semibold hover:from-orange-600 hover:via-red-600 hover:to-pink-700 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl transform">
                    <span className="flex items-center justify-center space-x-2">
                      <Heart className="w-5 h-5" />
                      <span>Send Feedback</span>
                    </span>
                  </button>
                  <div className="grid grid-cols-2 gap-4">
                    <button className="bg-white/80 backdrop-blur-sm border-2 border-orange-200 text-orange-700 px-4 py-3 rounded-xl font-semibold hover:bg-orange-50 hover:border-orange-300 transition-all duration-300 hover:scale-105 shadow-md">
                      💬 Live Chat
                    </button>
                    <button className="bg-white/80 backdrop-blur-sm border-2 border-orange-200 text-orange-700 px-4 py-3 rounded-xl font-semibold hover:bg-orange-50 hover:border-orange-300 transition-all duration-300 hover:scale-105 shadow-md">
                      📧 Email Us
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-50 to-slate-100 rounded-2xl p-6 border border-gray-200/50 animate-fade-in" style={{ animationDelay: '0.5s' }}>
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <span className="text-2xl mr-3">💡</span>
              Quick Tips
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                "Use voice messages for faster communication",
                "Enable dark mode for better night viewing",
                "Customize chat wallpapers for personal touch",
                "Set up two-factor authentication for security"
              ].map((tip, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 bg-white rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300">
                  <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-pulse"></div>
                  <span className="text-gray-700 text-sm font-medium">{tip}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (currentView === 'about') {
    return (
      <div className="h-full bg-white overflow-y-auto animate-fade-in">
        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-6">
          <button 
            onClick={() => setCurrentView('help')}
            className="flex items-center text-white/80 hover:text-white mb-2 transition-colors duration-200 hover:scale-105"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back
          </button>
          <h1 className="text-2xl font-bold">About ConnectWave</h1>
          <p className="text-white/80 mt-1">Your secure messaging companion</p>
        </div>
        
        <div className="p-4 space-y-6">
          <div className="text-center mb-6 animate-scale-in">
            <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-xl hover:scale-110 transition-transform duration-300">
              <span className="text-3xl text-white font-bold">CW</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-900">ConnectWave v1.0.0</h2>
            <p className="text-gray-600 font-medium">Developed by Neura</p>
          </div>
          
          <div className="prose prose-sm max-w-none space-y-6">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100 animate-fade-in">
              <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                <Heart className="w-5 h-5 text-red-500 mr-2" />
                Our Mission
              </h3>
              <p className="text-gray-700 leading-relaxed">
                ConnectWave is designed to bring people closer together through seamless, secure, and intuitive messaging. 
                We believe that communication should be effortless, private, and accessible to everyone, anywhere, anytime.
              </p>
            </div>
            
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border border-green-100 animate-fade-in">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Key Features</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  'End-to-end encrypted messaging',
                  'Real-time voice and video calls',
                  'Status updates and stories',
                  'Group conversations',
                  'Cross-platform synchronization',
                  'Dark mode support'
                ].map((feature, index) => (
                  <div key={index} className="flex items-center space-x-2 text-gray-700">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-purple-50 to-violet-50 rounded-xl p-6 border border-purple-100 animate-fade-in">
              <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                <Shield className="w-5 h-5 text-purple-600 mr-2" />
                Security & Privacy
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Your privacy is our top priority. All messages are encrypted end-to-end, ensuring that only you and 
                your intended recipients can read your conversations. We don't store your messages on our servers, 
                and we never share your personal data with third parties.
              </p>
            </div>
            
            <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-6 border border-orange-100 animate-fade-in">
              <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                <Mail className="w-5 h-5 text-orange-600 mr-2" />
                Contact Us
              </h3>
              <div className="space-y-2 text-gray-700">
                <p>📧 Email: support@connectwave.com</p>
                <p>🌐 Website: www.connectwave.com</p>
                <p>📱 Follow us on social media for updates and news</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (currentView === 'privacy') {
    return (
      <div className="h-full bg-white overflow-y-auto animate-fade-in">
        <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white p-6">
          <button 
            onClick={() => setCurrentView('help')}
            className="flex items-center text-white/80 hover:text-white mb-2 transition-colors duration-200 hover:scale-105"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back
          </button>
          <h1 className="text-2xl font-bold">Privacy Policy</h1>
          <p className="text-white/80 mt-1">How we protect your information</p>
        </div>
        
        <div className="p-4 space-y-6">
          <div className="prose prose-sm max-w-none space-y-6">
            <p className="text-sm text-gray-500 mb-4 bg-gray-50 p-3 rounded-lg">Last updated: May 25, 2025</p>
            
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100 animate-fade-in">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Information We Collect</h3>
              <p className="text-gray-700 mb-3">We collect minimal information necessary to provide our services:</p>
              <div className="space-y-2">
                {[
                  'Account information (phone number, profile name)',
                  'Usage data (app interactions, feature usage)',
                  'Device information (OS version, app version)',
                  'Contact list (only with your permission)'
                ].map((item, index) => (
                  <div key={index} className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-gray-700 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border border-green-100 animate-fade-in">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">How We Use Your Information</h3>
              <div className="space-y-2">
                {[
                  'To provide and maintain our services',
                  'To verify your identity and prevent fraud',
                  'To improve app performance and user experience',
                  'To send important service notifications'
                ].map((item, index) => (
                  <div key={index} className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-gray-700 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-purple-50 to-violet-50 rounded-xl p-6 border border-purple-100 animate-fade-in">
              <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                <Shield className="w-5 h-5 text-purple-600 mr-2" />
                Data Protection
              </h3>
              <p className="text-gray-700 leading-relaxed">
                All messages are protected with end-to-end encryption using industry-standard protocols. 
                This means that only you and your intended recipients can read your messages - not even we can access them.
              </p>
            </div>
            
            <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-6 border border-orange-100 animate-fade-in">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Data Sharing</h3>
              <p className="text-gray-700 mb-3">We do not sell, trade, or share your personal information with third parties, except:</p>
              <div className="space-y-2">
                {[
                  'When required by law',
                  'To protect our users\' safety',
                  'With your explicit consent'
                ].map((item, index) => (
                  <div key={index} className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-gray-700 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-gray-50 to-slate-50 rounded-xl p-6 border border-gray-200 animate-fade-in">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Your Rights</h3>
              <p className="text-gray-700 mb-3">
                You have the right to access, update, or delete your personal information. 
                You can also export your data or deactivate your account at any time through the app settings.
              </p>
              
              <h3 className="text-lg font-semibold text-gray-900 mb-3 mt-6">Contact Us</h3>
              <p className="text-gray-700">
                If you have questions about this Privacy Policy, contact us at privacy@connectwave.com
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (currentView === 'terms') {
    return (
      <div className="h-full bg-white overflow-y-auto animate-fade-in">
        <div className="bg-gradient-to-r from-purple-500 to-violet-600 text-white p-6">
          <button 
            onClick={() => setCurrentView('help')}
            className="flex items-center text-white/80 hover:text-white mb-2 transition-colors duration-200 hover:scale-105"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back
          </button>
          <h1 className="text-2xl font-bold">Terms & Conditions</h1>
          <p className="text-white/80 mt-1">Usage terms and guidelines</p>
        </div>
        
        <div className="p-4 space-y-6">
          <div className="prose prose-sm max-w-none space-y-6">
            <p className="text-sm text-gray-500 mb-4 bg-gray-50 p-3 rounded-lg">Last updated: May 25, 2025</p>
            
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100 animate-fade-in">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Acceptance of Terms</h3>
              <p className="text-gray-700 leading-relaxed">
                By using ConnectWave, you agree to these Terms & Conditions. If you don't agree, 
                please don't use our services.
              </p>
            </div>
            
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border border-green-100 animate-fade-in">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">User Responsibilities</h3>
              <div className="space-y-2">
                {[
                  'Use the app lawfully and respectfully',
                  'Don\'t share harmful, illegal, or inappropriate content',
                  'Respect other users\' privacy and rights',
                  'Keep your account secure',
                  'Don\'t attempt to hack or disrupt our services'
                ].map((item, index) => (
                  <div key={index} className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-gray-700 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-red-50 to-pink-50 rounded-xl p-6 border border-red-100 animate-fade-in">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Prohibited Content</h3>
              <p className="text-gray-700 mb-3">You may not share content that:</p>
              <div className="space-y-2">
                {[
                  'Violates laws or regulations',
                  'Promotes violence or hatred',
                  'Contains spam or malware',
                  'Infringes on intellectual property rights',
                  'Harasses or bullies others'
                ].map((item, index) => (
                  <div key={index} className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-gray-700 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-6 border border-yellow-100 animate-fade-in">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Service Availability</h3>
              <p className="text-gray-700 leading-relaxed">
                We strive to keep ConnectWave available 24/7, but we may temporarily suspend 
                services for maintenance, updates, or technical issues.
              </p>
            </div>
            
            <div className="bg-gradient-to-r from-purple-50 to-violet-50 rounded-xl p-6 border border-purple-100 animate-fade-in">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Account Termination</h3>
              <p className="text-gray-700 leading-relaxed">
                We may suspend or terminate accounts that violate these terms. You can delete 
                your account at any time through the app settings.
              </p>
            </div>
            
            <div className="bg-gradient-to-r from-gray-50 to-slate-50 rounded-xl p-6 border border-gray-200 animate-fade-in">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Limitation of Liability</h3>
              <p className="text-gray-700 mb-4 leading-relaxed">
                ConnectWave is provided "as is" without warranties. We're not liable for any 
                indirect, incidental, or consequential damages arising from your use of our services.
              </p>
              
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Changes to Terms</h3>
              <p className="text-gray-700 mb-4 leading-relaxed">
                We may update these terms occasionally. We'll notify you of significant changes 
                through the app or by email.
              </p>
              
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Contact Us</h3>
              <p className="text-gray-700">
                Questions about these terms? Contact us at legal@connectwave.com
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full bg-white overflow-y-auto">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-6">
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-white/80 mt-1">Customize your experience</p>
      </div>

      {/* Settings List */}
      <div className="p-4 space-y-6">
        {settingsCategories.map((category, categoryIndex) => (
          <div key={categoryIndex} className="space-y-3">
            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
              {category.title}
            </h2>
            
            <div className="space-y-2">
              {category.items.map((item, itemIndex) => (
                <div 
                  key={itemIndex} 
                  className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors border border-gray-100 shadow-sm"
                  onClick={item.onClick}
                >
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-white" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-gray-900">{item.label}</h3>
                    <p className="text-sm text-gray-600 truncate">{item.description}</p>
                  </div>
                  
                  {item.toggle && (
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        item.onChange(!item.value);
                      }}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        item.value ? 'bg-blue-500' : 'bg-gray-300'
                      }`}
                    >
                      <span 
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                          item.value ? 'translate-x-6' : 'translate-x-1'
                        }`} 
                      />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* App Info */}
        <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-lg p-4 text-center border border-gray-100 shadow-sm">
          <h3 className="font-medium text-gray-900 mb-2">ConnectWave</h3>
          <p className="text-sm text-gray-600">Version 1.0.0</p>
          <p className="text-xs mt-1 text-slate-900">Developed by Neura</p>
        </div>
      </div>
    </div>
  );
};

export default SettingsPanel;
