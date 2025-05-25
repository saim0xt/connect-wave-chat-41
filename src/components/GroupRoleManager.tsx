
import React, { useState } from 'react';
import { Shield, Crown, User, Settings, Ban, UserMinus, Plus, Search } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface GroupMember {
  id: string;
  name: string;
  role: 'admin' | 'moderator' | 'member';
  joinedAt: string;
  lastActive: string;
  avatar?: string;
}

interface GroupRoleManagerProps {
  isOpen: boolean;
  onClose: () => void;
  groupName: string;
  members: GroupMember[];
  currentUserRole: 'admin' | 'moderator' | 'member';
  onUpdateRole: (memberId: string, newRole: 'admin' | 'moderator' | 'member') => void;
  onRemoveMember: (memberId: string) => void;
}

const GroupRoleManager: React.FC<GroupRoleManagerProps> = ({
  isOpen,
  onClose,
  groupName,
  members: initialMembers,
  currentUserRole,
  onUpdateRole,
  onRemoveMember
}) => {
  const [members, setMembers] = useState<GroupMember[]>(initialMembers);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMember, setSelectedMember] = useState<GroupMember | null>(null);

  const filteredMembers = members.filter(member =>
    member.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'admin':
        return <Crown className="w-4 h-4 text-yellow-500" />;
      case 'moderator':
        return <Shield className="w-4 h-4 text-blue-500" />;
      default:
        return <User className="w-4 h-4 text-gray-500" />;
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin':
        return 'bg-yellow-100 text-yellow-800';
      case 'moderator':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const canManageRole = (targetRole: string) => {
    if (currentUserRole === 'admin') return true;
    if (currentUserRole === 'moderator' && targetRole === 'member') return true;
    return false;
  };

  const handleRoleChange = (memberId: string, newRole: 'admin' | 'moderator' | 'member') => {
    setMembers(prev => prev.map(member =>
      member.id === memberId ? { ...member, role: newRole } : member
    ));
    onUpdateRole(memberId, newRole);
    console.log(`Role updated for ${memberId}: ${newRole}`);
  };

  const handleRemoveMember = (memberId: string) => {
    setMembers(prev => prev.filter(member => member.id !== memberId));
    onRemoveMember(memberId);
    console.log(`Member removed: ${memberId}`);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-hidden">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Shield className="w-5 h-5 text-blue-600" />
            <span>Manage Roles - {groupName}</span>
          </DialogTitle>
          <DialogDescription>
            Manage member roles and permissions for your group
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search members..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Role Statistics */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-yellow-50 p-3 rounded-lg text-center">
              <Crown className="w-5 h-5 text-yellow-500 mx-auto mb-1" />
              <div className="text-sm font-medium text-yellow-800">
                {members.filter(m => m.role === 'admin').length} Admins
              </div>
            </div>
            <div className="bg-blue-50 p-3 rounded-lg text-center">
              <Shield className="w-5 h-5 text-blue-500 mx-auto mb-1" />
              <div className="text-sm font-medium text-blue-800">
                {members.filter(m => m.role === 'moderator').length} Moderators
              </div>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg text-center">
              <User className="w-5 h-5 text-gray-500 mx-auto mb-1" />
              <div className="text-sm font-medium text-gray-800">
                {members.filter(m => m.role === 'member').length} Members
              </div>
            </div>
          </div>

          {/* Members List */}
          <div className="max-h-96 overflow-y-auto space-y-2">
            {filteredMembers.map((member) => (
              <div key={member.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-medium text-sm">
                      {member.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                    </span>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">{member.name}</div>
                    <div className="text-sm text-gray-500">
                      Joined {new Date(member.joinedAt).toLocaleDateString()}
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1 ${getRoleColor(member.role)}`}>
                    {getRoleIcon(member.role)}
                    <span className="capitalize">{member.role}</span>
                  </span>

                  {canManageRole(member.role) && (
                    <div className="flex items-center space-x-1">
                      {member.role !== 'admin' && currentUserRole === 'admin' && (
                        <button
                          onClick={() => handleRoleChange(member.id, 'admin')}
                          className="p-1 hover:bg-yellow-100 rounded text-yellow-600"
                          title="Make Admin"
                        >
                          <Crown className="w-4 h-4" />
                        </button>
                      )}
                      {member.role !== 'moderator' && (currentUserRole === 'admin' || currentUserRole === 'moderator') && (
                        <button
                          onClick={() => handleRoleChange(member.id, 'moderator')}
                          className="p-1 hover:bg-blue-100 rounded text-blue-600"
                          title="Make Moderator"
                        >
                          <Shield className="w-4 h-4" />
                        </button>
                      )}
                      {member.role !== 'member' && (
                        <button
                          onClick={() => handleRoleChange(member.id, 'member')}
                          className="p-1 hover:bg-gray-100 rounded text-gray-600"
                          title="Make Member"
                        >
                          <User className="w-4 h-4" />
                        </button>
                      )}
                      <button
                        onClick={() => handleRemoveMember(member.id)}
                        className="p-1 hover:bg-red-100 rounded text-red-600"
                        title="Remove Member"
                      >
                        <UserMinus className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default GroupRoleManager;
