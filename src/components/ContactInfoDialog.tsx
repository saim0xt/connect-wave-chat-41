
import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Phone, Video, MessageSquare, Mail, Shield, Star, User, Calendar, MapPin, Bell, BellOff, Trash2, Ban } from 'lucide-react';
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
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-sm max-h-[85vh] overflow-hidden p-0">
        <div className="overflow-y-auto max-h-[85vh]">
          <DialogHeader className="p-4 pb-2">
            <DialogTitle className="text-center text-lg">Contact Info</DialogTitle>
          </DialogHeader>
          
          <div className="px-4 pb-4 space-y-4">
            {/* Profile Section */}
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-white font-bold text-xl">
                  {chat.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                </span>
              </div>
              <h3 className="text-lg font-semibold">{chat.name}</h3>
              <p className="text-gray-500 text-sm">
                {chat.online ? 'Online' : 'Last seen 2 hours ago'}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-3 justify-center">
              <button
                onClick={onCall}
                className="flex flex-col items-center p-3 bg-green-100 text-green-600 rounded-xl hover:bg-green-200 transition-colors flex-1"
              >
                <Phone className="w-5 h-5 mb-1" />
                <span className="text-xs">Call</span>
              </button>
              <button
                onClick={onVideoCall}
                className="flex flex-col items-center p-3 bg-blue-100 text-blue-600 rounded-xl hover:bg-blue-200 transition-colors flex-1"
              >
                <Video className="w-5 h-5 mb-1" />
                <span className="text-xs">Video</span>
              </button>
              <button
                onClick={onMessage}
                className="flex flex-col items-center p-3 bg-purple-100 text-purple-600 rounded-xl hover:bg-purple-200 transition-colors flex-1"
              >
                <MessageSquare className="w-5 h-5 mb-1" />
                <span className="text-xs">Message</span>
              </button>
            </div>

            {/* Contact Details */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3 p-2 bg-gray-50 rounded-lg">
                <Mail className="w-4 h-4 text-gray-400 flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs text-gray-600">Email</p>
                  <p className="font-medium text-sm truncate">{chat.name.toLowerCase().replace(' ', '.')}@example.com</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 p-2 bg-gray-50 rounded-lg">
                <Phone className="w-4 h-4 text-gray-400 flex-shrink-0" />
                <div>
                  <p className="text-xs text-gray-600">Phone</p>
                  <p className="font-medium text-sm">+1 (555) 123-4567</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-2 bg-gray-50 rounded-lg">
                <Calendar className="w-4 h-4 text-gray-400 flex-shrink-0" />
                <div>
                  <p className="text-xs text-gray-600">Joined</p>
                  <p className="font-medium text-sm">March 2023</p>
                </div>
              </div>

              {chat.encryptionKey && (
                <div className="flex items-center space-x-3 p-2 bg-green-50 rounded-lg">
                  <Shield className="w-4 h-4 text-green-600 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-green-600">End-to-end encrypted</p>
                    <p className="text-xs text-gray-500">Messages are secured</p>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Actions */}
            <div className="space-y-1">
              <button 
                onClick={onMute}
                className="w-full flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-lg transition-colors text-left"
              >
                {chat.muted ? <Bell className="w-4 h-4 text-gray-400" /> : <BellOff className="w-4 h-4 text-gray-400" />}
                <span className="text-sm">{chat.muted ? 'Unmute notifications' : 'Mute notifications'}</span>
              </button>
              
              <button className="w-full flex items-center space-x-3 p-2 hover:bg-gray-50 rounded-lg transition-colors text-left">
                <Star className="w-4 h-4 text-gray-400" />
                <span className="text-sm">Add to favorites</span>
              </button>
              
              <button 
                onClick={onBlock}
                className="w-full flex items-center space-x-3 p-2 hover:bg-red-50 rounded-lg transition-colors text-left text-red-600"
              >
                <Ban className="w-4 h-4" />
                <span className="text-sm">Block contact</span>
              </button>
              
              <button 
                onClick={onDelete}
                className="w-full flex items-center space-x-3 p-2 hover:bg-red-50 rounded-lg transition-colors text-left text-red-600"
              >
                <Trash2 className="w-4 h-4" />
                <span className="text-sm">Delete contact</span>
              </button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ContactInfoDialog;
