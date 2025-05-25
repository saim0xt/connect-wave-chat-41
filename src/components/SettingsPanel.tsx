
import React, { useState } from 'react';
import { User, Bell, Lock, Image, HardDrive, Users, Heart, Shield, Moon, Volume } from 'lucide-react';

const SettingsPanel = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [currentView, setCurrentView] = useState('main');

  const settingsCategories = [{
    title: 'Account',
    items: [{
      icon: User,
      label: 'Profile',
      description: 'Name, about, phone number'
    }, {
      icon: Shield,
      label: 'Privacy',
      description: 'Block contacts, last seen'
    }, {
      icon: Lock,
      label: 'Security',
      description: 'Two-step verification'
    }]
  }, {
    title: 'Chats',
    items: [{
      icon: Image,
      label: 'Chat Wallpaper',
      description: 'Customize your chat background'
    }, {
      icon: Moon,
      label: 'Dark Mode',
      description: 'Switch to dark theme',
      toggle: true,
      value: darkMode,
      onChange: setDarkMode
    }, {
      icon: HardDrive,
      label: 'Storage',
      description: 'Manage local storage'
    }]
  }, {
    title: 'Notifications',
    items: [{
      icon: Bell,
      label: 'Message Notifications',
      description: 'Sound, vibration, popup',
      toggle: true,
      value: notifications,
      onChange: setNotifications
    }, {
      icon: Volume,
      label: 'Call Notifications',
      description: 'Ringtone and vibration'
    }, {
      icon: Users,
      label: 'Group Notifications',
      description: 'Group message settings'
    }]
  }, {
    title: 'Support',
    items: [{
      icon: Heart,
      label: 'Help & Feedback',
      description: 'FAQ, contact us, privacy policy',
      onClick: () => setCurrentView('help')
    }]
  }];

  if (currentView === 'help') {
    return (
      <div className="h-full bg-white overflow-y-auto">
        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-6">
          <button 
            onClick={() => setCurrentView('main')}
            className="text-white/80 hover:text-white mb-2"
          >
            ← Back
          </button>
          <h1 className="text-2xl font-bold">Help & Feedback</h1>
          <p className="text-white/80 mt-1">Get support and share your thoughts</p>
        </div>
        
        <div className="p-4 space-y-6">
          <div className="space-y-4">
            <button 
              onClick={() => setCurrentView('about')}
              className="w-full text-left p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <h3 className="font-medium text-gray-900">About ConnectWave</h3>
              <p className="text-sm text-gray-600">Learn more about our app</p>
            </button>
            
            <button 
              onClick={() => setCurrentView('privacy')}
              className="w-full text-left p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <h3 className="font-medium text-gray-900">Privacy Policy</h3>
              <p className="text-sm text-gray-600">How we protect your data</p>
            </button>
            
            <button 
              onClick={() => setCurrentView('terms')}
              className="w-full text-left p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <h3 className="font-medium text-gray-900">Terms & Conditions</h3>
              <p className="text-sm text-gray-600">Usage terms and conditions</p>
            </button>
          </div>
          
          <div className="bg-blue-50 rounded-lg p-4">
            <h3 className="font-medium text-blue-900 mb-2">Contact Support</h3>
            <p className="text-sm text-blue-700 mb-3">Need help? We're here for you!</p>
            <button className="bg-blue-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-600 transition-colors">
              Send Feedback
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (currentView === 'about') {
    return (
      <div className="h-full bg-white overflow-y-auto">
        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-6">
          <button 
            onClick={() => setCurrentView('help')}
            className="text-white/80 hover:text-white mb-2"
          >
            ← Back
          </button>
          <h1 className="text-2xl font-bold">About ConnectWave</h1>
          <p className="text-white/80 mt-1">Your secure messaging companion</p>
        </div>
        
        <div className="p-4 space-y-6">
          <div className="text-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl text-white font-bold">CW</span>
            </div>
            <h2 className="text-xl font-bold text-gray-900">ConnectWave v1.0.0</h2>
            <p className="text-gray-600">Developed by Neura</p>
          </div>
          
          <div className="prose prose-sm max-w-none">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Our Mission</h3>
            <p className="text-gray-700 mb-4">
              ConnectWave is designed to bring people closer together through seamless, secure, and intuitive messaging. 
              We believe that communication should be effortless, private, and accessible to everyone, anywhere, anytime.
            </p>
            
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Key Features</h3>
            <ul className="text-gray-700 space-y-2 mb-4">
              <li>• End-to-end encrypted messaging</li>
              <li>• Real-time voice and video calls</li>
              <li>• Status updates and stories</li>
              <li>• Group conversations</li>
              <li>• Cross-platform synchronization</li>
              <li>• Dark mode support</li>
            </ul>
            
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Security & Privacy</h3>
            <p className="text-gray-700 mb-4">
              Your privacy is our top priority. All messages are encrypted end-to-end, ensuring that only you and 
              your intended recipients can read your conversations. We don't store your messages on our servers, 
              and we never share your personal data with third parties.
            </p>
            
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Contact Us</h3>
            <p className="text-gray-700">
              Email: support@connectwave.com<br/>
              Website: www.connectwave.com<br/>
              Follow us on social media for updates and news.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (currentView === 'privacy') {
    return (
      <div className="h-full bg-white overflow-y-auto">
        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-6">
          <button 
            onClick={() => setCurrentView('help')}
            className="text-white/80 hover:text-white mb-2"
          >
            ← Back
          </button>
          <h1 className="text-2xl font-bold">Privacy Policy</h1>
          <p className="text-white/80 mt-1">How we protect your information</p>
        </div>
        
        <div className="p-4 space-y-6">
          <div className="prose prose-sm max-w-none">
            <p className="text-sm text-gray-500 mb-4">Last updated: May 25, 2025</p>
            
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Information We Collect</h3>
            <p className="text-gray-700 mb-4">
              We collect minimal information necessary to provide our services:
            </p>
            <ul className="text-gray-700 space-y-1 mb-4">
              <li>• Account information (phone number, profile name)</li>
              <li>• Usage data (app interactions, feature usage)</li>
              <li>• Device information (OS version, app version)</li>
              <li>• Contact list (only with your permission)</li>
            </ul>
            
            <h3 className="text-lg font-semibold text-gray-900 mb-2">How We Use Your Information</h3>
            <ul className="text-gray-700 space-y-1 mb-4">
              <li>• To provide and maintain our services</li>
              <li>• To verify your identity and prevent fraud</li>
              <li>• To improve app performance and user experience</li>
              <li>• To send important service notifications</li>
            </ul>
            
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Data Protection</h3>
            <p className="text-gray-700 mb-4">
              All messages are protected with end-to-end encryption using industry-standard protocols. 
              This means that only you and your intended recipients can read your messages - not even we can access them.
            </p>
            
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Data Sharing</h3>
            <p className="text-gray-700 mb-4">
              We do not sell, trade, or share your personal information with third parties, except:
            </p>
            <ul className="text-gray-700 space-y-1 mb-4">
              <li>• When required by law</li>
              <li>• To protect our users' safety</li>
              <li>• With your explicit consent</li>
            </ul>
            
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Your Rights</h3>
            <p className="text-gray-700 mb-4">
              You have the right to access, update, or delete your personal information. 
              You can also export your data or deactivate your account at any time through the app settings.
            </p>
            
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Contact Us</h3>
            <p className="text-gray-700">
              If you have questions about this Privacy Policy, contact us at privacy@connectwave.com
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (currentView === 'terms') {
    return (
      <div className="h-full bg-white overflow-y-auto">
        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-6">
          <button 
            onClick={() => setCurrentView('help')}
            className="text-white/80 hover:text-white mb-2"
          >
            ← Back
          </button>
          <h1 className="text-2xl font-bold">Terms & Conditions</h1>
          <p className="text-white/80 mt-1">Usage terms and guidelines</p>
        </div>
        
        <div className="p-4 space-y-6">
          <div className="prose prose-sm max-w-none">
            <p className="text-sm text-gray-500 mb-4">Last updated: May 25, 2025</p>
            
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Acceptance of Terms</h3>
            <p className="text-gray-700 mb-4">
              By using ConnectWave, you agree to these Terms & Conditions. If you don't agree, 
              please don't use our services.
            </p>
            
            <h3 className="text-lg font-semibold text-gray-900 mb-2">User Responsibilities</h3>
            <ul className="text-gray-700 space-y-1 mb-4">
              <li>• Use the app lawfully and respectfully</li>
              <li>• Don't share harmful, illegal, or inappropriate content</li>
              <li>• Respect other users' privacy and rights</li>
              <li>• Keep your account secure</li>
              <li>• Don't attempt to hack or disrupt our services</li>
            </ul>
            
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Prohibited Content</h3>
            <p className="text-gray-700 mb-2">You may not share content that:</p>
            <ul className="text-gray-700 space-y-1 mb-4">
              <li>• Violates laws or regulations</li>
              <li>• Promotes violence or hatred</li>
              <li>• Contains spam or malware</li>
              <li>• Infringes on intellectual property rights</li>
              <li>• Harasses or bullies others</li>
            </ul>
            
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Service Availability</h3>
            <p className="text-gray-700 mb-4">
              We strive to keep ConnectWave available 24/7, but we may temporarily suspend 
              services for maintenance, updates, or technical issues.
            </p>
            
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Account Termination</h3>
            <p className="text-gray-700 mb-4">
              We may suspend or terminate accounts that violate these terms. You can delete 
              your account at any time through the app settings.
            </p>
            
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Limitation of Liability</h3>
            <p className="text-gray-700 mb-4">
              ConnectWave is provided "as is" without warranties. We're not liable for any 
              indirect, incidental, or consequential damages arising from your use of our services.
            </p>
            
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Changes to Terms</h3>
            <p className="text-gray-700 mb-4">
              We may update these terms occasionally. We'll notify you of significant changes 
              through the app or by email.
            </p>
            
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Contact Us</h3>
            <p className="text-gray-700">
              Questions about these terms? Contact us at legal@connectwave.com
            </p>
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
                  className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition-colors border border-gray-100"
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
        <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-lg p-4 text-center border border-gray-100">
          <h3 className="font-medium text-gray-900 mb-2">ConnectWave</h3>
          <p className="text-sm text-gray-600">Version 1.0.0</p>
          <p className="text-xs mt-1 text-slate-900">Developed by Neura</p>
        </div>
      </div>
    </div>
  );
};

export default SettingsPanel;
