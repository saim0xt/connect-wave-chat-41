
import React, { useState } from 'react';
import { Shield, Clock, UserCheck, Trash2, Plus } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';

interface TempAdmin {
  id: string;
  userId: string;
  userName: string;
  assignedBy: string;
  assignedAt: Date;
  expiresAt: Date;
  permissions: string[];
}

interface TemporaryAdminManagerProps {
  isOpen: boolean;
  onClose: () => void;
  groupName: string;
  groupParticipants: string[];
  onUpdateTempAdmins: (admins: TempAdmin[]) => void;
}

const TemporaryAdminManager: React.FC<TemporaryAdminManagerProps> = ({
  isOpen,
  onClose,
  groupName,
  groupParticipants,
  onUpdateTempAdmins
}) => {
  const [tempAdmins, setTempAdmins] = useState<TempAdmin[]>([
    {
      id: '1',
      userId: 'user1',
      userName: 'Sarah Wilson',
      assignedBy: 'You',
      assignedAt: new Date(),
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
      permissions: ['manage_participants', 'delete_messages']
    }
  ]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newAdmin, setNewAdmin] = useState({
    userId: '',
    duration: '7', // days
    permissions: ['manage_participants']
  });

  const permissions = [
    { id: 'manage_participants', label: 'Add/Remove Participants' },
    { id: 'delete_messages', label: 'Delete Messages' },
    { id: 'edit_group_info', label: 'Edit Group Info' },
    { id: 'manage_events', label: 'Manage Events' }
  ];

  const handleAddTempAdmin = () => {
    if (!newAdmin.userId) return;

    const selectedUser = groupParticipants.find(p => p === newAdmin.userId) || newAdmin.userId;
    const durationMs = parseInt(newAdmin.duration) * 24 * 60 * 60 * 1000;
    
    const tempAdmin: TempAdmin = {
      id: Date.now().toString(),
      userId: newAdmin.userId,
      userName: selectedUser,
      assignedBy: 'You',
      assignedAt: new Date(),
      expiresAt: new Date(Date.now() + durationMs),
      permissions: newAdmin.permissions
    };

    const updatedAdmins = [...tempAdmins, tempAdmin];
    setTempAdmins(updatedAdmins);
    onUpdateTempAdmins(updatedAdmins);
    
    setNewAdmin({
      userId: '',
      duration: '7',
      permissions: ['manage_participants']
    });
    setShowAddForm(false);
    console.log('Temporary admin added:', tempAdmin);
  };

  const handleRemoveTempAdmin = (adminId: string) => {
    const updatedAdmins = tempAdmins.filter(admin => admin.id !== adminId);
    setTempAdmins(updatedAdmins);
    onUpdateTempAdmins(updatedAdmins);
    console.log('Temporary admin removed:', adminId);
  };

  const getTimeRemaining = (expiresAt: Date) => {
    const now = new Date();
    const diff = expiresAt.getTime() - now.getTime();
    
    if (diff <= 0) return 'Expired';
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    
    if (days > 0) return `${days}d ${hours}h remaining`;
    return `${hours}h remaining`;
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Shield className="w-5 h-5 text-purple-600" />
            <span>Temporary Admin Roles</span>
          </DialogTitle>
          <p className="text-sm text-gray-500">Manage temporary admin privileges for {groupName}</p>
        </DialogHeader>

        <div className="space-y-4 mt-4">
          {/* Current Temporary Admins */}
          <div>
            <h3 className="font-medium text-gray-900 mb-3">Current Temporary Admins</h3>
            
            {tempAdmins.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <Shield className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                <p>No temporary admins assigned</p>
              </div>
            ) : (
              <div className="space-y-3">
                {tempAdmins.map((admin) => (
                  <div key={admin.id} className="bg-gray-50 rounded-lg p-4 border">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
                          <UserCheck className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">{admin.userName}</h4>
                          <p className="text-sm text-gray-500">
                            Assigned by {admin.assignedBy} • {admin.assignedAt.toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleRemoveTempAdmin(admin.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    
                    <div className="mt-3 flex items-center space-x-4 text-sm">
                      <div className="flex items-center space-x-1 text-orange-600">
                        <Clock className="w-4 h-4" />
                        <span>{getTimeRemaining(admin.expiresAt)}</span>
                      </div>
                      <div className="text-gray-600">
                        {admin.permissions.length} permission{admin.permissions.length !== 1 ? 's' : ''}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Add New Temporary Admin */}
          {!showAddForm ? (
            <button
              onClick={() => setShowAddForm(true)}
              className="w-full p-3 border-2 border-dashed border-gray-300 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-colors flex items-center justify-center space-x-2"
            >
              <Plus className="w-5 h-5 text-purple-600" />
              <span className="font-medium text-purple-600">Add Temporary Admin</span>
            </button>
          ) : (
            <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
              <h4 className="font-medium text-gray-900 mb-3">Add Temporary Admin</h4>
              
              <div className="space-y-3">
                {/* User Selection */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Select User
                  </label>
                  <select
                    value={newAdmin.userId}
                    onChange={(e) => setNewAdmin(prev => ({ ...prev, userId: e.target.value }))}
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="">Choose a participant...</option>
                    {groupParticipants.map((participant) => (
                      <option key={participant} value={participant}>
                        {participant}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Duration */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Duration
                  </label>
                  <select
                    value={newAdmin.duration}
                    onChange={(e) => setNewAdmin(prev => ({ ...prev, duration: e.target.value }))}
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="1">1 day</option>
                    <option value="3">3 days</option>
                    <option value="7">1 week</option>
                    <option value="14">2 weeks</option>
                    <option value="30">1 month</option>
                  </select>
                </div>

                {/* Permissions */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Permissions
                  </label>
                  <div className="space-y-2">
                    {permissions.map((permission) => (
                      <label key={permission.id} className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          checked={newAdmin.permissions.includes(permission.id)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setNewAdmin(prev => ({
                                ...prev,
                                permissions: [...prev.permissions, permission.id]
                              }));
                            } else {
                              setNewAdmin(prev => ({
                                ...prev,
                                permissions: prev.permissions.filter(p => p !== permission.id)
                              }));
                            }
                          }}
                          className="rounded"
                        />
                        <span className="text-sm text-gray-700">{permission.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex justify-end space-x-2 pt-2">
                  <button
                    onClick={() => setShowAddForm(false)}
                    className="px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleAddTempAdmin}
                    disabled={!newAdmin.userId || newAdmin.permissions.length === 0}
                    className="px-3 py-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-lg hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  >
                    Add Admin
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="flex justify-end mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
          >
            Done
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default TemporaryAdminManager;
