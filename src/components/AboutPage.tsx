
import React from 'react';
import { ArrowLeft, Heart, Star, Users, Zap, Shield, Globe, Award } from 'lucide-react';

interface AboutPageProps {
  onBack: () => void;
}

const AboutPage: React.FC<AboutPageProps> = ({ onBack }) => {
  const features = [
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Instant messaging with real-time delivery and notifications',
      color: 'from-yellow-400 to-orange-500'
    },
    {
      icon: Shield,
      title: 'End-to-End Encryption',
      description: 'Your conversations are protected with military-grade encryption',
      color: 'from-green-400 to-blue-500'
    },
    {
      icon: Users,
      title: 'Group Chats',
      description: 'Connect with unlimited friends in group conversations',
      color: 'from-purple-400 to-pink-500'
    },
    {
      icon: Globe,
      title: 'Global Reach',
      description: 'Message anyone, anywhere in the world instantly',
      color: 'from-blue-400 to-indigo-500'
    }
  ];

  const stats = [
    { number: '500M+', label: 'Active Users' },
    { number: '10B+', label: 'Messages Daily' },
    { number: '180+', label: 'Countries' },
    { number: '99.9%', label: 'Uptime' }
  ];

  return (
    <div className="h-full bg-gradient-to-br from-indigo-50 via-white to-purple-50 overflow-y-auto animate-fade-in">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6">
        <button 
          onClick={onBack}
          className="flex items-center text-white hover:text-gray-200 mb-4 transition-all duration-300 hover:scale-105 group"
        >
          <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform duration-300" />
          <span className="font-medium">Back to Help</span>
        </button>
        <div className="text-center">
          <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm animate-scale-in">
            <Heart className="w-10 h-10 text-red-400" />
          </div>
          <h1 className="text-3xl font-bold mb-2 animate-fade-in">About ConnectWave</h1>
          <p className="text-white/90 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            Connecting hearts, minds, and moments worldwide
          </p>
        </div>
      </div>

      <div className="p-6 space-y-8">
        {/* Mission Statement */}
        <div className="bg-white rounded-2xl p-6 shadow-lg animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
            <Award className="w-6 h-6 mr-2 text-indigo-600" />
            Our Mission
          </h2>
          <p className="text-gray-600 leading-relaxed">
            At ConnectWave, we believe in the power of human connection. Our mission is to create 
            a platform that brings people together, fostering meaningful relationships and enabling 
            seamless communication across the globe. We're committed to innovation, privacy, and 
            creating experiences that truly matter.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-fade-in" style={{ animationDelay: '0.4s' }}>
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className="bg-white rounded-xl p-4 text-center shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105"
              style={{ animationDelay: `${0.5 + index * 0.1}s` }}
            >
              <div className="text-2xl font-bold text-indigo-600 mb-1">{stat.number}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Features */}
        <div className="space-y-4 animate-fade-in" style={{ animationDelay: '0.6s' }}>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Why Choose ConnectWave?</h2>
          <div className="grid gap-4">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 group"
                style={{ animationDelay: `${0.7 + index * 0.1}s` }}
              >
                <div className="flex items-start space-x-4">
                  <div className={`w-12 h-12 bg-gradient-to-r ${feature.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div className="bg-gradient-to-r from-purple-100 to-indigo-100 rounded-2xl p-6 animate-fade-in" style={{ animationDelay: '1s' }}>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Team</h2>
          <p className="text-gray-600 mb-4">
            ConnectWave is built by a passionate team of developers, designers, and dreamers 
            from around the world. We're united by our vision of creating technology that brings 
            people closer together.
          </p>
          <div className="flex items-center space-x-2">
            <Star className="w-5 h-5 text-yellow-500" />
            <span className="text-sm text-gray-600">Made with ❤️ by the Neura Team</span>
          </div>
        </div>

        {/* Contact */}
        <div className="bg-white rounded-2xl p-6 shadow-lg text-center animate-fade-in" style={{ animationDelay: '1.1s' }}>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Get in Touch</h2>
          <p className="text-gray-600 mb-4">
            Have questions, suggestions, or just want to say hello?
          </p>
          <button className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-6 py-3 rounded-xl font-medium hover:shadow-lg transition-all duration-300 hover:scale-105">
            Contact Us
          </button>
        </div>

        {/* Version Info */}
        <div className="text-center text-gray-500 text-sm animate-fade-in" style={{ animationDelay: '1.2s' }}>
          <p>ConnectWave v1.0.0</p>
          <p>© 2024 Neura Technologies. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
