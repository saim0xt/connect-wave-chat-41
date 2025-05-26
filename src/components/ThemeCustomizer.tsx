
import React, { useState, useEffect } from 'react';
import { Palette, Sun, Moon, Monitor, Check, Download } from 'lucide-react';

interface ThemeCustomizerProps {
  onThemeChange: (theme: string) => void;
  currentTheme: string;
}

const ThemeCustomizer: React.FC<ThemeCustomizerProps> = ({ onThemeChange, currentTheme }) => {
  const [selectedTheme, setSelectedTheme] = useState(currentTheme);

  const themes = [
    {
      id: 'light',
      name: 'Light',
      icon: Sun,
      primary: '#3B82F6',
      secondary: '#F3F4F6',
      background: '#FFFFFF',
      text: '#1F2937'
    },
    {
      id: 'dark',
      name: 'Dark',
      icon: Moon,
      primary: '#60A5FA',
      secondary: '#374151',
      background: '#111827',
      text: '#F9FAFB'
    },
    {
      id: 'auto',
      name: 'Auto',
      icon: Monitor,
      primary: '#6366F1',
      secondary: '#E5E7EB',
      background: '#F9FAFB',
      text: '#374151'
    },
    {
      id: 'purple',
      name: 'Purple Dream',
      icon: Palette,
      primary: '#8B5CF6',
      secondary: '#F3E8FF',
      background: '#FEFEFE',
      text: '#1F2937'
    },
    {
      id: 'green',
      name: 'Forest',
      icon: Palette,
      primary: '#10B981',
      secondary: '#ECFDF5',
      background: '#FFFFFF',
      text: '#065F46'
    },
    {
      id: 'orange',
      name: 'Sunset',
      icon: Palette,
      primary: '#F97316',
      secondary: '#FFF7ED',
      background: '#FFFFFF',
      text: '#9A3412'
    },
    {
      id: 'rose',
      name: 'Rose Gold',
      icon: Palette,
      primary: '#F43F5E',
      secondary: '#FFF1F2',
      background: '#FFFFFF',
      text: '#881337'
    },
    {
      id: 'teal',
      name: 'Ocean',
      icon: Palette,
      primary: '#14B8A6',
      secondary: '#F0FDFA',
      background: '#FFFFFF',
      text: '#134E4A'
    }
  ];

  const customThemes = [
    {
      id: 'cyberpunk',
      name: 'Cyberpunk',
      primary: '#FF0080',
      secondary: '#1A0033',
      background: '#0A0A0A',
      text: '#00FF80',
      premium: true
    },
    {
      id: 'pastel',
      name: 'Pastel Dreams',
      primary: '#FFB3E6',
      secondary: '#E6F3FF',
      background: '#FFFAFD',
      text: '#4A4A4A',
      premium: true
    }
  ];

  const handleThemeSelect = (themeId: string) => {
    setSelectedTheme(themeId);
    onThemeChange(themeId);
    
    // Apply theme to CSS variables
    const theme = [...themes, ...customThemes].find(t => t.id === themeId);
    if (theme) {
      document.documentElement.style.setProperty('--theme-primary', theme.primary);
      document.documentElement.style.setProperty('--theme-secondary', theme.secondary);
      document.documentElement.style.setProperty('--theme-background', theme.background);
      document.documentElement.style.setProperty('--theme-text', theme.text);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Customize Theme</h2>
        <p className="text-gray-600">Choose your preferred app appearance</p>
      </div>

      {/* System Themes */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">System Themes</h3>
        <div className="grid grid-cols-2 gap-4">
          {themes.slice(0, 3).map((theme) => {
            const IconComponent = theme.icon;
            return (
              <button
                key={theme.id}
                onClick={() => handleThemeSelect(theme.id)}
                className={`relative p-4 rounded-xl border-2 transition-all hover:scale-105 ${
                  selectedTheme === theme.id
                    ? 'border-blue-500 shadow-lg'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                style={{ backgroundColor: theme.background }}
              >
                <div className="flex items-center space-x-3 mb-3">
                  <div 
                    className="w-10 h-10 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: theme.primary }}
                  >
                    <IconComponent className="w-5 h-5" style={{ color: theme.background }} />
                  </div>
                  <span className="font-medium" style={{ color: theme.text }}>
                    {theme.name}
                  </span>
                </div>
                <div className="flex space-x-2">
                  <div className="w-4 h-4 rounded" style={{ backgroundColor: theme.primary }}></div>
                  <div className="w-4 h-4 rounded" style={{ backgroundColor: theme.secondary }}></div>
                  <div className="w-4 h-4 rounded border" style={{ backgroundColor: theme.background }}></div>
                </div>
                {selectedTheme === theme.id && (
                  <div className="absolute top-2 right-2 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Color Themes */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Color Themes</h3>
        <div className="grid grid-cols-2 gap-4">
          {themes.slice(3).map((theme) => {
            const IconComponent = theme.icon;
            return (
              <button
                key={theme.id}
                onClick={() => handleThemeSelect(theme.id)}
                className={`relative p-4 rounded-xl border-2 transition-all hover:scale-105 ${
                  selectedTheme === theme.id
                    ? 'border-blue-500 shadow-lg'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                style={{ backgroundColor: theme.background }}
              >
                <div className="flex items-center space-x-3 mb-3">
                  <div 
                    className="w-10 h-10 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: theme.primary }}
                  >
                    <IconComponent className="w-5 h-5" style={{ color: theme.background }} />
                  </div>
                  <span className="font-medium" style={{ color: theme.text }}>
                    {theme.name}
                  </span>
                </div>
                <div className="flex space-x-2">
                  <div className="w-4 h-4 rounded" style={{ backgroundColor: theme.primary }}></div>
                  <div className="w-4 h-4 rounded" style={{ backgroundColor: theme.secondary }}></div>
                  <div className="w-4 h-4 rounded border" style={{ backgroundColor: theme.background }}></div>
                </div>
                {selectedTheme === theme.id && (
                  <div className="absolute top-2 right-2 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Premium Themes */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Premium Themes</h3>
        <div className="grid grid-cols-2 gap-4">
          {customThemes.map((theme) => (
            <button
              key={theme.id}
              onClick={() => handleThemeSelect(theme.id)}
              className={`relative p-4 rounded-xl border-2 transition-all hover:scale-105 ${
                selectedTheme === theme.id
                  ? 'border-blue-500 shadow-lg'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              style={{ backgroundColor: theme.background }}
            >
              <div className="flex items-center space-x-3 mb-3">
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: theme.primary }}
                >
                  <Palette className="w-5 h-5" style={{ color: theme.background }} />
                </div>
                <span className="font-medium" style={{ color: theme.text }}>
                  {theme.name}
                </span>
                <span className="text-xs bg-yellow-500 text-white px-2 py-1 rounded-full">PRO</span>
              </div>
              <div className="flex space-x-2">
                <div className="w-4 h-4 rounded" style={{ backgroundColor: theme.primary }}></div>
                <div className="w-4 h-4 rounded" style={{ backgroundColor: theme.secondary }}></div>
                <div className="w-4 h-4 rounded border" style={{ backgroundColor: theme.background }}></div>
              </div>
              {selectedTheme === theme.id && (
                <div className="absolute top-2 right-2 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                  <Check className="w-4 h-4 text-white" />
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Download More Themes */}
      <button className="w-full py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-semibold hover:from-blue-600 hover:to-purple-700 transition-all hover:scale-105 flex items-center justify-center space-x-2">
        <Download className="w-5 h-5" />
        <span>Download More Themes</span>
      </button>
    </div>
  );
};

export default ThemeCustomizer;
