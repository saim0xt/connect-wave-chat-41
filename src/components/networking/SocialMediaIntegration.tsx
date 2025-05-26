
import React, { useState } from 'react';
import { Share2, Twitter, Facebook, Instagram, Linkedin, Github, Link, Plus, Check, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from '@/hooks/use-toast';

interface SocialAccount {
  id: string;
  platform: string;
  username: string;
  connected: boolean;
  icon: React.ReactNode;
  color: string;
  followers?: number;
}

const SocialMediaIntegration: React.FC = () => {
  const [socialAccounts, setSocialAccounts] = useState<SocialAccount[]>([
    {
      id: '1',
      platform: 'Twitter',
      username: '@johndoe',
      connected: true,
      icon: <Twitter className="w-5 h-5" />,
      color: 'text-blue-400',
      followers: 1250
    },
    {
      id: '2',
      platform: 'Facebook',
      username: 'john.doe',
      connected: false,
      icon: <Facebook className="w-5 h-5" />,
      color: 'text-blue-600'
    },
    {
      id: '3',
      platform: 'Instagram',
      username: '@johndoe_',
      connected: true,
      icon: <Instagram className="w-5 h-5" />,
      color: 'text-pink-500',
      followers: 890
    },
    {
      id: '4',
      platform: 'LinkedIn',
      username: 'john-doe',
      connected: false,
      icon: <Linkedin className="w-5 h-5" />,
      color: 'text-blue-700'
    },
    {
      id: '5',
      platform: 'GitHub',
      username: 'johndoe',
      connected: true,
      icon: <Github className="w-5 h-5" />,
      color: 'text-gray-900',
      followers: 156
    }
  ]);

  const [newAccountUrl, setNewAccountUrl] = useState('');
  const [autoShare, setAutoShare] = useState(true);
  const { toast } = useToast();

  const toggleConnection = (accountId: string) => {
    setSocialAccounts(accounts => 
      accounts.map(account => 
        account.id === accountId 
          ? { ...account, connected: !account.connected }
          : account
      )
    );
    
    const account = socialAccounts.find(acc => acc.id === accountId);
    toast({
      title: account?.connected ? "Account Disconnected" : "Account Connected",
      description: `${account?.platform} has been ${account?.connected ? 'disconnected' : 'connected'}.`,
    });
  };

  const handleAddAccount = () => {
    if (newAccountUrl.trim()) {
      toast({
        title: "Account Added",
        description: "New social media account has been added to your profile.",
      });
      setNewAccountUrl('');
    }
  };

  const handleShareContent = (platform: string) => {
    toast({
      title: `Sharing to ${platform}`,
      description: "Opening sharing interface...",
    });
  };

  const handleImportContacts = (platform: string) => {
    toast({
      title: `Importing from ${platform}`,
      description: "Scanning for contacts to import...",
    });
  };

  return (
    <ScrollArea className="h-full">
      <div className="space-y-6">
        {/* Auto-share Settings */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-gray-900">Auto-share Status</h3>
              <p className="text-sm text-gray-600">Automatically share your ConnectWave status to social media</p>
            </div>
            <Switch
              checked={autoShare}
              onCheckedChange={setAutoShare}
            />
          </div>
        </div>

        {/* Connected Accounts */}
        <div>
          <h3 className="font-medium text-gray-900 mb-4 flex items-center">
            <Share2 className="w-4 h-4 mr-2" />
            Connected Accounts
          </h3>
          
          <div className="space-y-3">
            {socialAccounts.map((account) => (
              <div key={account.id} className="bg-white border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={account.color}>
                      {account.icon}
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">{account.platform}</h4>
                      <p className="text-sm text-gray-600">{account.username}</p>
                      {account.followers && (
                        <p className="text-xs text-gray-500">{account.followers} followers</p>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    {account.connected && (
                      <div className="flex space-x-1">
                        <Button
                          onClick={() => handleShareContent(account.platform)}
                          size="sm"
                          variant="outline"
                        >
                          <Share2 className="w-3 h-3" />
                        </Button>
                        <Button
                          onClick={() => handleImportContacts(account.platform)}
                          size="sm"
                          variant="outline"
                        >
                          <Plus className="w-3 h-3" />
                        </Button>
                      </div>
                    )}
                    
                    <Button
                      onClick={() => toggleConnection(account.id)}
                      size="sm"
                      variant={account.connected ? "destructive" : "default"}
                      className={account.connected ? "" : "bg-green-500 hover:bg-green-600"}
                    >
                      {account.connected ? (
                        <>
                          <X className="w-3 h-3 mr-1" />
                          Disconnect
                        </>
                      ) : (
                        <>
                          <Check className="w-3 h-3 mr-1" />
                          Connect
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Add New Account */}
        <div className="bg-gray-50 rounded-lg p-4">
          <h4 className="font-medium text-gray-900 mb-3 flex items-center">
            <Plus className="w-4 h-4 mr-2" />
            Add New Account
          </h4>
          
          <div className="flex space-x-2">
            <div className="flex-1">
              <Label htmlFor="account-url" className="sr-only">Account URL</Label>
              <div className="relative">
                <Link className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                <Input
                  id="account-url"
                  value={newAccountUrl}
                  onChange={(e) => setNewAccountUrl(e.target.value)}
                  placeholder="Enter social media profile URL..."
                  className="pl-10"
                />
              </div>
            </div>
            <Button onClick={handleAddAccount} disabled={!newAccountUrl.trim()}>
              Add
            </Button>
          </div>
        </div>

        {/* Sharing Analytics */}
        <div className="bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-lg p-4">
          <h4 className="font-medium text-gray-900 mb-3">Sharing Analytics</h4>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">24</div>
              <div className="text-sm text-gray-600">Posts Shared</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">1.2K</div>
              <div className="text-sm text-gray-600">Total Reach</div>
            </div>
          </div>
        </div>

        {/* Privacy Notice */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <h4 className="font-medium text-gray-900 mb-2">Privacy & Permissions</h4>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>• We only access public information from connected accounts</li>
            <li>• You control what content gets shared automatically</li>
            <li>• Disconnect accounts anytime to revoke permissions</li>
            <li>• Contact information is imported with your explicit consent</li>
          </ul>
        </div>
      </div>
    </ScrollArea>
  );
};

export default SocialMediaIntegration;
