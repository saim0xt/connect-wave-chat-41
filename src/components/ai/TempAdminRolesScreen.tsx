
import React, { useState } from 'react';
import { Shield, Clock, User, Plus, X, Calendar } from 'lucide-react';
import CompactBottomSheet from '../CompactBottomSheet';

interface TempAdmin {
  id: number;
  name: string;
  role: string;
  assignedBy: string;
  assignedAt: string;
  expiresAt: string;
  status: 'active' | 'expired';
  permissions: string[];
}

interface Member {
  id: number;
  name: string;
  isAdmin: boolean;
}

interface TempAdminRolesScreenProps {
  isOpen: boolean;
  onClose: () => void;
  groupName: string;
}

const TempAdminRolesScreen: React.FC<TempAdminRolesScreenProps> = ({ isOpen, onClose, groupName }) => {
  const [tempAdmins, setTempAdmins] = useState<TempAdmin[]>([
    {
      id: 1,
      name: 'Charlie Wilson',
      role: 'Event Coordinator',
      assignedBy: 'Alice',
      assignedAt: '2024-01-15',
      expiresAt: '2024-01-22',
      status: 'active',
      permissions: ['Manage Events', 'Pin Messages', 'Mute Members']
    },
    {
      id: 2,
      name: 'Diana Smith',
      role: 'Moderator',
      assignedBy: 'Bob',
      assignedAt: '2024-01-10',
      expiresAt: '2024-01-17',
      status: 'expired',
      permissions: ['Delete Messages', 'Warn Members']
    }
  ]);

  const [showAssignForm, setShowAssignForm] = useState(false);
  const [selectedMember, setSelectedMember] = useState('');
  const [roleName, setRoleName] = useState('');
  const [duration, setDuration] = useState('7');
  const [selectedPermissions, setSelectedPermissions] = useState<string[]>([]);

  const members: Member[] = [
    { id: 1, name: 'Emma Davis', isAdmin: false },
    { id: 2, name: 'Frank Miller', isAdmin: false },
    { id: 3, name: 'Grace Johnson', isAdmin: false },
    { id: 4, name: 'Henry Brown', isAdmin: false }
  ];

  const availablePermissions = [
    'Manage Events',
    'Pin Messages',
    'Mute Members',
    'Delete Messages',
    'Warn Members',
    'Invite Members',
    'Change Group Info'
  ];

  const handleAssignRole = () => {
    if (!selectedMember || !roleName.trim() || selectedPermissions.length === 0) return;

    const member = members.find(m => m.id.toString() === selectedMember);
    if (!member) return;

    const expirationDate = new Date();
    expirationDate.setDate(expirationDate.getDate() + parseInt(duration));

    const newTempAdmin: TempAdmin = {
      id: Date.now(),
      name: member.name,
      role: roleName.trim(),
      assignedBy: 'You',
      assignedAt: new Date().toISOString().split('T')[0],
      expiresAt: expirationDate.toISOString().split('T')[0],
      status: 'active',
      permissions: selectedPermissions
    };

    setTempAdmins([newTempAdmin, ...tempAdmins]);
    setShowAssignForm(false);
    setSelectedMember('');
    setRoleName('');
    setDuration('7');
    setSelectedPermissions([]);
  };

  const handleRevokeRole = (adminId: number) => {
    setTempAdmins(tempAdmins.filter(admin => admin.id !== adminId));
  };

  const togglePermission = (permission: string) => {
    setSelectedPermissions(prev =>
      prev.includes(permission)
        ? prev.filter(p => p !== permission)
        : [...prev, permission]
    );
  };

  const getStatusColor = (status: string) => {
    return status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800';
  };

  return (
    <CompactBottomSheet isOpen={isOpen} onClose={onClose} title={`Admin Roles - ${groupName}`} height="lg">
      <div className="p-4 space-y-4">
        {/* Info Banner */}
        <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
          <div className="flex items-center space-x-2">
            <Shield className="w-4 h-4 text-purple-600" />
            <p className="text-sm text-purple-700">
              Assign temporary admin roles with specific permissions and expiration dates.
            </p>
          </div>
        </div>

        {/* Assign New Role Button */}
        <button
          onClick={() => setShowAssignForm(true)}
          className="w-full flex items-center justify-center space-x-2 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Assign Temporary Role</span>
        </button>

        {/* Assign Role Form */}
        {showAssignForm && (
          <div className="bg-gray-50 rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-medium text-gray-900">Assign Role</h3>
              <button
                onClick={() => setShowAssignForm(false)}
                className="p-1 text-gray-400 hover:text-gray-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Member</label>
              <select
                value={selectedMember}
                onChange={(e) => setSelectedMember(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="">Select a member</option>
                {members.map((member) => (
                  <option key={member.id} value={member.id}>{member.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Role Name</label>
              <input
                type="text"
                value={roleName}
                onChange={(e) => setRoleName(e.target.value)}
                placeholder="e.g., Event Coordinator"
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Duration (days)</label>
              <select
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="1">1 day</option>
                <option value="3">3 days</option>
                <option value="7">1 week</option>
                <option value="14">2 weeks</option>
                <option value="30">1 month</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Permissions</label>
              <div className="space-y-2 max-h-32 overflow-y-auto">
                {availablePermissions.map((permission) => (
                  <label key={permission} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={selectedPermissions.includes(permission)}
                      onChange={() => togglePermission(permission)}
                      className="rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                    />
                    <span className="text-sm text-gray-700">{permission}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="flex space-x-2">
              <button
                onClick={handleAssignRole}
                disabled={!selectedMember || !roleName.trim() || selectedPermissions.length === 0}
                className="flex-1 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                Assign Role
              </button>
              <button
                onClick={() => setShowAssignForm(false)}
                className="flex-1 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Current Temporary Admins */}
        <div className="space-y-3 max-h-80 overflow-y-auto">
          <h3 className="text-sm font-medium text-gray-700">Current Temporary Roles</h3>
          {tempAdmins.map((admin) => (
            <div key={admin.id} className="bg-white border border-gray-200 rounded-lg p-3">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <User className="w-4 h-4 text-gray-400" />
                  <div>
                    <h4 className="font-medium text-gray-900">{admin.name}</h4>
                    <p className="text-sm text-gray-600">{admin.role}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(admin.status)}`}>
                    {admin.status}
                  </span>
                  {admin.status === 'active' && (
                    <button
                      onClick={() => handleRevokeRole(admin.id)}
                      className="p-1 text-red-500 hover:bg-red-50 rounded"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </div>

              <div className="text-xs text-gray-500 space-y-1">
                <div className="flex items-center space-x-1">
                  <Calendar className="w-3 h-3" />
                  <span>Assigned: {admin.assignedAt} by {admin.assignedBy}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="w-3 h-3" />
                  <span>Expires: {admin.expiresAt}</span>
                </div>
              </div>

              <div className="mt-2">
                <div className="text-xs text-gray-500 mb-1">Permissions:</div>
                <div className="flex flex-wrap gap-1">
                  {admin.permissions.map((permission, i) => (
                    <span key={i} className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded">
                      {permission}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </CompactBottomSheet>
  );
};

export default TempAdminRolesScreen;
