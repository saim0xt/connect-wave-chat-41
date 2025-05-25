
import React, { useState } from 'react';
import { Hash, Plus, Settings, Users, MessageSquare, Pin, Lock, Globe, X, Edit3 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface SubGroup {
  id: string;
  name: string;
  description: string;
  type: 'public' | 'private';
  memberCount: number;
  messageCount: number;
  isPinned: boolean;
  createdAt: string;
  lastActivity: string;
}

interface SubGroupManagerProps {
  isOpen: boolean;
  onClose: () => void;
  groupName: string;
  subGroups: SubGroup[];
  currentUserRole: 'admin' | 'moderator' | 'member';
  onCreateSubGroup: (subGroup: Omit<SubGroup, 'id' | 'memberCount' | 'messageCount' | 'createdAt' | 'lastActivity'>) => void;
  onEditSubGroup: (id: string, updates: Partial<SubGroup>) => void;
  onDeleteSubGroup: (id: string) => void;
  onJoinSubGroup: (id: string) => void;
}

const SubGroupManager: React.FC<SubGroupManagerProps> = ({
  isOpen,
  onClose,
  groupName,
  subGroups: initialSubGroups,
  currentUserRole,
  onCreateSubGroup,
  onEditSubGroup,
  onDeleteSubGroup,
  onJoinSubGroup
}) => {
  const [subGroups, setSubGroups] = useState<SubGroup[]>(initialSubGroups);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingSubGroup, setEditingSubGroup] = useState<SubGroup | null>(null);
  const [newSubGroup, setNewSubGroup] = useState({
    name: '',
    description: '',
    type: 'public' as 'public' | 'private',
    isPinned: false
  });

  const canCreateSubGroup = currentUserRole === 'admin' || currentUserRole === 'moderator';
  const canEditSubGroup = currentUserRole === 'admin' || currentUserRole === 'moderator';

  const handleCreateSubGroup = () => {
    if (!newSubGroup.name.trim()) return;

    const subGroupToCreate = {
      ...newSubGroup,
      name: newSubGroup.name.trim()
    };

    onCreateSubGroup(subGroupToCreate);
    setSubGroups(prev => [...prev, {
      ...subGroupToCreate,
      id: Date.now().toString(),
      memberCount: 1,
      messageCount: 0,
      createdAt: new Date().toISOString(),
      lastActivity: new Date().toISOString()
    }]);

    setNewSubGroup({ name: '', description: '', type: 'public', isPinned: false });
    setShowCreateForm(false);
    console.log('Sub-group created:', subGroupToCreate);
  };

  const handleEditSubGroup = (id: string, updates: Partial<SubGroup>) => {
    setSubGroups(prev => prev.map(sg => sg.id === id ? { ...sg, ...updates } : sg));
    onEditSubGroup(id, updates);
    setEditingSubGroup(null);
    console.log('Sub-group updated:', id, updates);
  };

  const handleDeleteSubGroup = (id: string) => {
    setSubGroups(prev => prev.filter(sg => sg.id !== id));
    onDeleteSubGroup(id);
    console.log('Sub-group deleted:', id);
  };

  const handleJoinSubGroup = (id: string) => {
    onJoinSubGroup(id);
    console.log('Joined sub-group:', id);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[80vh] overflow-hidden">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Hash className="w-5 h-5 text-green-600" />
            <span>Sub-Groups - {groupName}</span>
          </DialogTitle>
          <DialogDescription>
            Create and manage topic-based channels within your group
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Create Button */}
          {canCreateSubGroup && !showCreateForm && (
            <button
              onClick={() => setShowCreateForm(true)}
              className="w-full flex items-center justify-center space-x-2 p-3 border-2 border-dashed border-gray-300 rounded-lg hover:border-green-500 hover:bg-green-50 transition-colors"
            >
              <Plus className="w-5 h-5 text-green-600" />
              <span className="font-medium text-green-600">Create New Sub-Group</span>
            </button>
          )}

          {/* Create Form */}
          {showCreateForm && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h3 className="font-semibold text-green-900 mb-3">Create New Sub-Group</h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <input
                    type="text"
                    value={newSubGroup.name}
                    onChange={(e) => setNewSubGroup(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="e.g., general, announcements, random"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea
                    value={newSubGroup.description}
                    onChange={(e) => setNewSubGroup(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="What is this sub-group for?"
                    rows={2}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>

                <div className="flex items-center space-x-4">
                  <label className="flex items-center space-x-2">
                    <input
                      type="radio"
                      name="type"
                      value="public"
                      checked={newSubGroup.type === 'public'}
                      onChange={(e) => setNewSubGroup(prev => ({ ...prev, type: e.target.value as 'public' | 'private' }))}
                      className="text-green-600"
                    />
                    <Globe className="w-4 h-4 text-gray-500" />
                    <span className="text-sm">Public</span>
                  </label>
                  
                  <label className="flex items-center space-x-2">
                    <input
                      type="radio"
                      name="type"
                      value="private"
                      checked={newSubGroup.type === 'private'}
                      onChange={(e) => setNewSubGroup(prev => ({ ...prev, type: e.target.value as 'public' | 'private' }))}
                      className="text-green-600"
                    />
                    <Lock className="w-4 h-4 text-gray-500" />
                    <span className="text-sm">Private</span>
                  </label>
                </div>

                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="pinned"
                    checked={newSubGroup.isPinned}
                    onChange={(e) => setNewSubGroup(prev => ({ ...prev, isPinned: e.target.checked }))}
                    className="text-green-600"
                  />
                  <label htmlFor="pinned" className="text-sm text-gray-700">Pin to top</label>
                </div>

                <div className="flex space-x-2">
                  <button
                    onClick={handleCreateSubGroup}
                    disabled={!newSubGroup.name.trim()}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Create
                  </button>
                  <button
                    onClick={() => setShowCreateForm(false)}
                    className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Sub-Groups List */}
          <div className="max-h-96 overflow-y-auto space-y-3">
            {subGroups.length === 0 ? (
              <div className="text-center py-8">
                <Hash className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">No sub-groups yet</p>
                <p className="text-sm text-gray-400">Create topic-based channels to organize conversations</p>
              </div>
            ) : (
              subGroups
                .sort((a, b) => (b.isPinned ? 1 : 0) - (a.isPinned ? 1 : 0))
                .map((subGroup) => (
                  <div key={subGroup.id} className="bg-white border rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <Hash className="w-5 h-5 text-gray-600" />
                          <h3 className="font-semibold text-gray-900">{subGroup.name}</h3>
                          {subGroup.isPinned && <Pin className="w-4 h-4 text-yellow-500" />}
                          {subGroup.type === 'private' ? (
                            <Lock className="w-4 h-4 text-gray-500" />
                          ) : (
                            <Globe className="w-4 h-4 text-gray-500" />
                          )}
                        </div>
                        
                        {subGroup.description && (
                          <p className="text-gray-600 text-sm mb-3">{subGroup.description}</p>
                        )}
                        
                        <div className="flex items-center space-x-4 text-sm text-gray-500">
                          <div className="flex items-center space-x-1">
                            <Users className="w-4 h-4" />
                            <span>{subGroup.memberCount} members</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <MessageSquare className="w-4 h-4" />
                            <span>{subGroup.messageCount} messages</span>
                          </div>
                          <span>Last active {new Date(subGroup.lastActivity).toLocaleDateString()}</span>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleJoinSubGroup(subGroup.id)}
                          className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700 transition-colors"
                        >
                          Join
                        </button>
                        
                        {canEditSubGroup && (
                          <>
                            <button
                              onClick={() => setEditingSubGroup(subGroup)}
                              className="p-1 hover:bg-gray-100 rounded"
                            >
                              <Edit3 className="w-4 h-4 text-gray-600" />
                            </button>
                            <button
                              onClick={() => handleDeleteSubGroup(subGroup.id)}
                              className="p-1 hover:bg-red-100 rounded text-red-600"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                ))
            )}
          </div>
        </div>

        {/* Edit Dialog */}
        {editingSubGroup && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-lg p-6 w-full max-w-md">
              <h3 className="font-semibold text-gray-900 mb-4">Edit Sub-Group</h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <input
                    type="text"
                    value={editingSubGroup.name}
                    onChange={(e) => setEditingSubGroup(prev => prev ? { ...prev, name: e.target.value } : null)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea
                    value={editingSubGroup.description}
                    onChange={(e) => setEditingSubGroup(prev => prev ? { ...prev, description: e.target.value } : null)}
                    rows={2}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="edit-pinned"
                    checked={editingSubGroup.isPinned}
                    onChange={(e) => setEditingSubGroup(prev => prev ? { ...prev, isPinned: e.target.checked } : null)}
                    className="text-green-600"
                  />
                  <label htmlFor="edit-pinned" className="text-sm text-gray-700">Pin to top</label>
                </div>

                <div className="flex space-x-2 pt-4">
                  <button
                    onClick={() => editingSubGroup && handleEditSubGroup(editingSubGroup.id, editingSubGroup)}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setEditingSubGroup(null)}
                    className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default SubGroupManager;
