
import React, { useState } from 'react';
import { User, Phone, Video, MessageSquare, Mail, MapPin, Calendar, Shield, Volume2, VolumeX, Trash2, Edit3, Star, Share, Settings } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Chat } from '../types/Message';

interface ContactInfoDialogProps {
  isOpen: boolean;
  onClose: () => void;
  chat: Chat;
  onCall: () => void;
  onVideoCall: () => void;
  onMessage: () => void;
  onMute: () => void;
  onBlock: () => void;
  onDelete: () => void;
}

const ContactInfoDialog: React.FC<ContactInfoDialogProps> = ({
  isOpen,
  onClose,
  chat,
  onCall,
  onVideoCall,
  onMessage,
  onMute,
  onBlock,
  onDelete
}) => {
  const [showEdit, setShowEdit] = useState(false);
  const [nickname, setNickname] = useState(chat.name);

  const contactInfo = {
    phone: '+1 (555) 123-4567',
    email: 'contact@example.com',
    location: 'San Francisco, CA',
    joinDate: 'January 2023',
    mutualContacts: 12,
    sharedGroups: 3
  };

  const handleSaveNickname = () => {
    console.log('Saving nickname:', nickname);
    setShowEdit(false);
  };

  const shareContact = () => {
    if (navigator.share) {
      navigator.share({
        title: `Contact: ${chat.name}`,
        text: `Connect with ${chat.name}`,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(`Contact: ${chat.name}`);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-3">
            <User className="w-6 h-6 text-blue-600" />
            <span>{chat.isGroup ? 'Group Info' : 'Contact Info'}</span>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Profile Section */}
          <div className="text-center">
            <div className="w-24 h-24 mx-auto bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mb-4">
              <span className="text-white font-bold text-2xl">
                {chat.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
              </span>
            </div>
            
            <div className="space-y-2">
              {showEdit ? (
                <div className="flex items-center space-x-2">
                  <input
                    value={nickname}
                    onChange={(e) => setNickname(e.target.value)}
                    className="flex-1 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-center"
                    onKeyPress={(e) => e.key === 'Enter' && handleSaveNickname()}
                  />
                  <button
                    onClick={handleSaveNickname}
                    className="p-2 text-green-600 hover:bg-green-50 rounded-lg"
                  >
                    <Star className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center justify-center space-x-2">
                  <h2 className="text-xl font-bold text-gray-900">{nickname}</h2>
                  <button
                    onClick={() => setShowEdit(true)}
                    className="p-1 text-gray-400 hover:text-gray-600"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                </div>
              )}
              
              <div className="flex items-center justify-center space-x-2">
                <div className={`w-3 h-3 rounded-full ${chat.online ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                <span className="text-sm text-gray-600">
                  {chat.online ? 'Online' : 'Last seen 2 hours ago'}
                </span>
              </div>
            </div>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h3 className="font-semibold text-gray-900">Contact Details</h3>
            
            <div className="space-y-3">
              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <Phone className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-sm font-medium text-gray-900">{contactInfo.phone}</p>
                  <p className="text-xs text-gray-500">Mobile</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <Mail className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-sm font-medium text-gray-900">{contactInfo.email}</p>
                  <p className="text-xs text-gray-500">Email</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <MapPin className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-sm font-medium text-gray-900">{contactInfo.location}</p>
                  <p className="text-xs text-gray-500">Location</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <Calendar className="w-5 h-5 text-gray-500" />
                <div>
                  <p className="text-sm font-medium text-gray-900">Joined {contactInfo.joinDate}</p>
                  <p className="text-xs text-gray-500">Member since</p>
                </div>
              </div>
            </div>
          </div>

          {/* Connection Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-3 bg-blue-50 rounded-lg">
              <p className="text-2xl font-bold text-blue-600">{contactInfo.mutualContacts}</p>
              <p className="text-xs text-blue-800">Mutual Contacts</p>
            </div>
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <p className="text-2xl font-bold text-green-600">{contactInfo.sharedGroups}</p>
              <p className="text-xs text-green-800">Shared Groups</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-3 gap-3">
            <button
              onClick={() => { onCall(); onClose(); }}
              className="flex flex-col items-center space-y-2 p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors"
            >
              <Phone className="w-6 h-6 text-green-600" />
              <span className="text-sm font-medium text-green-700">Call</span>
            </button>

            <button
              onClick={() => { onVideoCall(); onClose(); }}
              className="flex flex-col items-center space-y-2 p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
            >
              <Video className="w-6 h-6 text-blue-600" />
              <span className="text-sm font-medium text-blue-700">Video</span>
            </button>

            <button
              onClick={() => { onMessage(); onClose(); }}
              className="flex flex-col items-center space-y-2 p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors"
            >
              <MessageSquare className="w-6 h-6 text-purple-600" />
              <span className="text-sm font-medium text-purple-700">Message</span>
            </button>
          </div>

          {/* Additional Actions */}
          <div className="space-y-2">
            <button
              onClick={shareContact}
              className="w-full flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors"
            >
              <Share className="w-5 h-5 text-gray-500" />
              <span className="text-sm font-medium text-gray-700">Share Contact</span>
            </button>

            <button
              onClick={() => { onMute(); onClose(); }}
              className="w-full flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors"
            >
              {chat.muted ? <Volume2 className="w-5 h-5 text-gray-500" /> : <VolumeX className="w-5 h-5 text-gray-500" />}
              <span className="text-sm font-medium text-gray-700">
                {chat.muted ? 'Unmute' : 'Mute'} Notifications
              </span>
            </button>

            <button
              onClick={() => { onBlock(); onClose(); }}
              className="w-full flex items-center space-x-3 p-3 hover:bg-red-50 rounded-lg transition-colors"
            >
              <Shield className="w-5 h-5 text-red-500" />
              <span className="text-sm font-medium text-red-600">Block Contact</span>
            </button>

            <button
              onClick={() => { onDelete(); onClose(); }}
              className="w-full flex items-center space-x-3 p-3 hover:bg-red-50 rounded-lg transition-colors"
            >
              <Trash2 className="w-5 h-5 text-red-500" />
              <span className="text-sm font-medium text-red-600">Delete Contact</span>
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ContactInfoDialog;
