
import React, { useState } from 'react';
import { Download, Upload, RefreshCw, Check, X, Phone, Mail, Users, Cloud, Smartphone, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';

interface SyncSource {
  id: string;
  name: string;
  icon: React.ReactNode;
  description: string;
  connected: boolean;
  lastSync?: string;
  contactCount?: number;
  status: 'idle' | 'syncing' | 'success' | 'error';
}

interface ImportedContact {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  source: string;
  selected: boolean;
  duplicate: boolean;
}

const ContactSync: React.FC = () => {
  const [syncSources, setSyncSources] = useState<SyncSource[]>([
    {
      id: '1',
      name: 'Google Contacts',
      icon: <Globe className="w-5 h-5" />,
      description: 'Sync contacts from your Google account',
      connected: true,
      lastSync: '2 hours ago',
      contactCount: 245,
      status: 'idle'
    },
    {
      id: '2',
      name: 'Phone Contacts',
      icon: <Smartphone className="w-5 h-5" />,
      description: 'Import contacts from your device',
      connected: false,
      status: 'idle'
    },
    {
      id: '3',
      name: 'iCloud Contacts',
      icon: <Cloud className="w-5 h-5" />,
      description: 'Sync contacts from your iCloud account',
      connected: false,
      status: 'idle'
    },
    {
      id: '4',
      name: 'Outlook Contacts',
      icon: <Mail className="w-5 h-5" />,
      description: 'Import contacts from Microsoft Outlook',
      connected: true,
      lastSync: '1 day ago',
      contactCount: 89,
      status: 'idle'
    }
  ]);

  const [importedContacts] = useState<ImportedContact[]>([
    {
      id: '1',
      name: 'Sarah Wilson',
      email: 'sarah.wilson@email.com',
      phone: '+1 (555) 123-4567',
      source: 'Google',
      selected: true,
      duplicate: false
    },
    {
      id: '2',
      name: 'Alex Chen',
      email: 'alex.chen@email.com',
      phone: '+1 (555) 234-5678',
      source: 'Google',
      selected: true,
      duplicate: true
    },
    {
      id: '3',
      name: 'Emma Davis',
      email: 'emma.davis@email.com',
      source: 'Outlook',
      selected: false,
      duplicate: false
    }
  ]);

  const [autoSync, setAutoSync] = useState(true);
  const [syncProgress, setSyncProgress] = useState(0);
  const [isImporting, setIsImporting] = useState(false);
  const { toast } = useToast();

  const handleConnect = async (sourceId: string) => {
    setSyncSources(sources => 
      sources.map(source => 
        source.id === sourceId 
          ? { ...source, status: 'syncing' }
          : source
      )
    );

    // Simulate connection process
    setTimeout(() => {
      setSyncSources(sources => 
        sources.map(source => 
          source.id === sourceId 
            ? { 
                ...source, 
                connected: true, 
                status: 'success',
                lastSync: 'Just now',
                contactCount: Math.floor(Math.random() * 200) + 50
              }
            : source
        )
      );
      
      const sourceName = syncSources.find(s => s.id === sourceId)?.name;
      toast({
        title: "Connected Successfully",
        description: `${sourceName} has been connected and synced.`,
      });
    }, 2000);
  };

  const handleDisconnect = (sourceId: string) => {
    setSyncSources(sources => 
      sources.map(source => 
        source.id === sourceId 
          ? { ...source, connected: false, lastSync: undefined, contactCount: undefined }
          : source
      )
    );
    
    const sourceName = syncSources.find(s => s.id === sourceId)?.name;
    toast({
      title: "Disconnected",
      description: `${sourceName} has been disconnected.`,
    });
  };

  const handleSync = async (sourceId: string) => {
    setSyncSources(sources => 
      sources.map(source => 
        source.id === sourceId 
          ? { ...source, status: 'syncing' }
          : source
      )
    );

    // Simulate sync progress
    setSyncProgress(0);
    const interval = setInterval(() => {
      setSyncProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setSyncSources(sources => 
            sources.map(source => 
              source.id === sourceId 
                ? { ...source, status: 'success', lastSync: 'Just now' }
                : source
            )
          );
          toast({
            title: "Sync Complete",
            description: "Contacts have been successfully synced.",
          });
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const handleImportSelected = () => {
    setIsImporting(true);
    const selectedCount = importedContacts.filter(contact => contact.selected).length;
    
    setTimeout(() => {
      setIsImporting(false);
      toast({
        title: "Import Complete",
        description: `Successfully imported ${selectedCount} contacts.`,
      });
    }, 1500);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'syncing':
        return <RefreshCw className="w-4 h-4 animate-spin text-blue-500" />;
      case 'success':
        return <Check className="w-4 h-4 text-green-500" />;
      case 'error':
        return <X className="w-4 h-4 text-red-500" />;
      default:
        return null;
    }
  };

  return (
    <ScrollArea className="h-full">
      <div className="space-y-6">
        {/* Auto-sync Settings */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-gray-900">Auto-sync</h3>
              <p className="text-sm text-gray-600">Automatically sync contacts from connected sources</p>
            </div>
            <Switch
              checked={autoSync}
              onCheckedChange={setAutoSync}
            />
          </div>
        </div>

        {/* Sync Sources */}
        <div>
          <h3 className="font-medium text-gray-900 mb-4 flex items-center">
            <Download className="w-4 h-4 mr-2" />
            Sync Sources
          </h3>
          
          <div className="space-y-3">
            {syncSources.map((source) => (
              <div key={source.id} className="bg-white border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="text-blue-600">
                      {source.icon}
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 flex items-center space-x-2">
                        <span>{source.name}</span>
                        {getStatusIcon(source.status)}
                      </h4>
                      <p className="text-sm text-gray-600">{source.description}</p>
                      {source.connected && source.lastSync && (
                        <p className="text-xs text-gray-500">
                          Last sync: {source.lastSync}
                          {source.contactCount && ` • ${source.contactCount} contacts`}
                        </p>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    {source.connected && (
                      <Button
                        onClick={() => handleSync(source.id)}
                        disabled={source.status === 'syncing'}
                        size="sm"
                        variant="outline"
                      >
                        <RefreshCw className="w-3 h-3 mr-1" />
                        Sync
                      </Button>
                    )}
                    
                    <Button
                      onClick={() => source.connected ? handleDisconnect(source.id) : handleConnect(source.id)}
                      disabled={source.status === 'syncing'}
                      size="sm"
                      variant={source.connected ? "destructive" : "default"}
                      className={source.connected ? "" : "bg-green-500 hover:bg-green-600"}
                    >
                      {source.connected ? 'Disconnect' : 'Connect'}
                    </Button>
                  </div>
                </div>
                
                {source.status === 'syncing' && (
                  <div className="mt-3">
                    <Progress value={syncProgress} className="h-2" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Import Queue */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-medium text-gray-900 flex items-center">
              <Users className="w-4 h-4 mr-2" />
              Import Queue ({importedContacts.filter(c => c.selected).length} selected)
            </h3>
            <Button
              onClick={handleImportSelected}
              disabled={isImporting || importedContacts.filter(c => c.selected).length === 0}
              className="bg-green-500 hover:bg-green-600"
            >
              {isImporting ? (
                <>
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  Importing...
                </>
              ) : (
                <>
                  <Upload className="w-4 h-4 mr-2" />
                  Import Selected
                </>
              )}
            </Button>
          </div>
          
          <div className="space-y-2">
            {importedContacts.map((contact) => (
              <div key={contact.id} className="bg-white border border-gray-200 rounded-lg p-3 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    checked={contact.selected}
                    onChange={() => {}}
                    className="rounded border-gray-300"
                  />
                  <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-blue-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs font-bold">
                      {contact.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 flex items-center space-x-2">
                      <span>{contact.name}</span>
                      {contact.duplicate && (
                        <Badge variant="outline" className="bg-yellow-50 text-yellow-800 border-yellow-300">
                          Duplicate
                        </Badge>
                      )}
                    </h4>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      {contact.email && (
                        <span className="flex items-center">
                          <Mail className="w-3 h-3 mr-1" />
                          {contact.email}
                        </span>
                      )}
                      {contact.phone && (
                        <span className="flex items-center">
                          <Phone className="w-3 h-3 mr-1" />
                          {contact.phone}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                
                <Badge variant="outline" className="text-xs">
                  {contact.source}
                </Badge>
              </div>
            ))}
          </div>
        </div>

        {/* Sync Statistics */}
        <div className="bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-lg p-4">
          <h4 className="font-medium text-gray-900 mb-3">Sync Statistics</h4>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-green-600">334</div>
              <div className="text-sm text-gray-600">Total Contacts</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-600">2</div>
              <div className="text-sm text-gray-600">Connected Sources</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-purple-600">12</div>
              <div className="text-sm text-gray-600">Pending Imports</div>
            </div>
          </div>
        </div>
      </div>
    </ScrollArea>
  );
};

export default ContactSync;
