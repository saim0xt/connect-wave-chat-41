
import React, { useState } from 'react';
import { Settings, Bell, BellOff, Shield, Eye, EyeOff, Trash2, Clock, Users, Volume2, VolumeX, Download, Upload } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Chat } from '../types/Message';

interface ChatSettingsDialogProps {
  isOpen: boolean;
  onClose: () => void;
  chat: Chat;
  onUpdateSettings: (settings: any) => void;
}

interface ChatSettings {
  notifications: boolean;
  sound: boolean;
  vibration: boolean;
  readReceipts: boolean;
  lastSeen: boolean;
  mediaAutoDownload: boolean;
  disappearingMessages: boolean;
  disappearingTime: '1h' | '1d' | '7d' | '90d';
  wallpaper: string;
  fontSize: 'small' | 'medium' | 'large';
  theme: 'light' | 'dark' | 'auto';
}

const ChatSettingsDialog: React.FC<ChatSettingsDialogProps> = ({
  isOpen,
  onClose,
  chat,
  onUpdateSettings
}) => {
  const [settings, setSettings] = useState<ChatSettings>({
    notifications: !chat.muted,
    sound: true,
    vibration: true,
    readReceipts: true,
    lastSeen: true,
    mediaAutoDownload: true,
    disappearingMessages: false,
    disappearingTime: '7d',
    wallpaper: 'default',
    fontSize: 'medium',
    theme: 'auto'
  });

  const updateSetting = (key: keyof ChatSettings, value: any) => {
    const newSettings = { ...settings, [key]: value };
    setSettings(newSettings);
    onUpdateSettings(newSettings);
    console.log(`Updated ${key} to:`, value);
  };

  const exportChatSettings = () => {
    const settingsBlob = new Blob([JSON.stringify(settings, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(settingsBlob);
    const element = document.createElement('a');
    element.href = url;
    element.download = `${chat.name}-settings.json`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const importChatSettings = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          try {
            const importedSettings = JSON.parse(e.target?.result as string);
            setSettings(importedSettings);
            onUpdateSettings(importedSettings);
            console.log('Settings imported successfully');
          } catch (error) {
            console.error('Failed to import settings:', error);
          }
        };
        reader.readAsText(file);
      }
    };
    input.click();
  };

  const ToggleSwitch = ({ enabled, onChange }: { enabled: boolean; onChange: (value: boolean) => void }) => (
    <label className="relative inline-flex items-center cursor-pointer">
      <input
        type="checkbox"
        checked={enabled}
        onChange={(e) => onChange(e.target.checked)}
        className="sr-only peer"
      />
      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
    </label>
  );

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-3">
            <Settings className="w-6 h-6 text-indigo-600" />
            <span>Chat Settings - {chat.name}</span>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Notifications */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center space-x-2">
              <Bell className="w-5 h-5" />
              <span>Notifications</span>
            </h3>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Notifications</p>
                  <p className="text-sm text-gray-600">Receive message notifications</p>
                </div>
                <ToggleSwitch
                  enabled={settings.notifications}
                  onChange={(value) => updateSetting('notifications', value)}
                />
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Sound</p>
                  <p className="text-sm text-gray-600">Play notification sounds</p>
                </div>
                <ToggleSwitch
                  enabled={settings.sound}
                  onChange={(value) => updateSetting('sound', value)}
                />
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Vibration</p>
                  <p className="text-sm text-gray-600">Vibrate on new messages</p>
                </div>
                <ToggleSwitch
                  enabled={settings.vibration}
                  onChange={(value) => updateSetting('vibration', value)}
                />
              </div>
            </div>
          </div>

          {/* Privacy */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center space-x-2">
              <Shield className="w-5 h-5" />
              <span>Privacy</span>
            </h3>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Read Receipts</p>
                  <p className="text-sm text-gray-600">Show when you've read messages</p>
                </div>
                <ToggleSwitch
                  enabled={settings.readReceipts}
                  onChange={(value) => updateSetting('readReceipts', value)}
                />
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Last Seen</p>
                  <p className="text-sm text-gray-600">Show your last seen time</p>
                </div>
                <ToggleSwitch
                  enabled={settings.lastSeen}
                  onChange={(value) => updateSetting('lastSeen', value)}
                />
              </div>

              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">Disappearing Messages</p>
                  <p className="text-sm text-gray-600">Auto-delete messages after time</p>
                </div>
                <ToggleSwitch
                  enabled={settings.disappearingMessages}
                  onChange={(value) => updateSetting('disappearingMessages', value)}
                />
              </div>

              {settings.disappearingMessages && (
                <div className="pl-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Delete after:</label>
                  <select
                    value={settings.disappearingTime}
                    onChange={(e) => updateSetting('disappearingTime', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  >
                    <option value="1h">1 hour</option>
                    <option value="1d">1 day</option>
                    <option value="7d">7 days</option>
                    <option value="90d">90 days</option>
                  </select>
                </div>
              )}
            </div>
          </div>

          {/* Media */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center space-x-2">
              <Download className="w-5 h-5" />
              <span>Media</span>
            </h3>
            
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="font-medium text-gray-900">Auto-Download Media</p>
                <p className="text-sm text-gray-600">Automatically download photos and videos</p>
              </div>
              <ToggleSwitch
                enabled={settings.mediaAutoDownload}
                onChange={(value) => updateSetting('mediaAutoDownload', value)}
              />
            </div>
          </div>

          {/* Appearance */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center space-x-2">
              <Eye className="w-5 h-5" />
              <span>Appearance</span>
            </h3>
            
            <div className="space-y-3">
              <div className="p-3 bg-gray-50 rounded-lg">
                <label className="block text-sm font-medium text-gray-700 mb-2">Font Size</label>
                <select
                  value={settings.fontSize}
                  onChange={(e) => updateSetting('fontSize', e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                >
                  <option value="small">Small</option>
                  <option value="medium">Medium</option>
                  <option value="large">Large</option>
                </select>
              </div>

              <div className="p-3 bg-gray-50 rounded-lg">
                <label className="block text-sm font-medium text-gray-700 mb-2">Theme</label>
                <select
                  value={settings.theme}
                  onChange={(e) => updateSetting('theme', e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                >
                  <option value="light">Light</option>
                  <option value="dark">Dark</option>
                  <option value="auto">Auto</option>
                </select>
              </div>

              <div className="p-3 bg-gray-50 rounded-lg">
                <label className="block text-sm font-medium text-gray-700 mb-2">Wallpaper</label>
                <select
                  value={settings.wallpaper}
                  onChange={(e) => updateSetting('wallpaper', e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                >
                  <option value="default">Default</option>
                  <option value="gradient">Gradient</option>
                  <option value="pattern">Pattern</option>
                  <option value="custom">Custom</option>
                </select>
              </div>
            </div>
          </div>

          {/* Export/Import Settings */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Backup & Restore</h3>
            
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={exportChatSettings}
                className="flex items-center justify-center space-x-2 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Download className="w-5 h-5" />
                <span>Export Settings</span>
              </button>

              <button
                onClick={importChatSettings}
                className="flex items-center justify-center space-x-2 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <Upload className="w-5 h-5" />
                <span>Import Settings</span>
              </button>
            </div>
          </div>

          {/* Group Settings (if applicable) */}
          {chat.isGroup && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center space-x-2">
                <Users className="w-5 h-5" />
                <span>Group Settings</span>
              </h3>
              
              <div className="space-y-3">
                <div className="p-3 bg-gray-50 rounded-lg">
                  <p className="font-medium text-gray-900">Group Participants</p>
                  <p className="text-sm text-gray-600">{chat.participants?.length || 0} members</p>
                </div>
                
                <button className="w-full text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
                  <p className="font-medium text-gray-900">Manage Group</p>
                  <p className="text-sm text-gray-600">Add/remove members, change settings</p>
                </button>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ChatSettingsDialog;
