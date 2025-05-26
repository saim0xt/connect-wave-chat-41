
import React, { useState } from 'react';
import { Users, MapPin, Heart, MessageSquare, Search, Filter, Plus, Star, Trending, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from '@/hooks/use-toast';

interface CommunityGroup {
  id: string;
  name: string;
  description: string;
  category: string;
  members: number;
  location?: string;
  isPublic: boolean;
  isTrending: boolean;
  isJoined: boolean;
  avatar: string;
  tags: string[];
  lastActivity: string;
  rating: number;
}

const CommunityGroups: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { toast } = useToast();

  const mockGroups: CommunityGroup[] = [
    {
      id: '1',
      name: 'Tech Enthusiasts NYC',
      description: 'A community for technology lovers in New York City. Share ideas, network, and stay updated with the latest tech trends.',
      category: 'Technology',
      members: 2847,
      location: 'New York, NY',
      isPublic: true,
      isTrending: true,
      isJoined: false,
      avatar: '/placeholder.svg',
      tags: ['Programming', 'AI', 'Startups'],
      lastActivity: '2 hours ago',
      rating: 4.8
    },
    {
      id: '2',
      name: 'Coffee Lovers United',
      description: 'For people who appreciate great coffee and want to discover new cafes and brewing techniques.',
      category: 'Lifestyle',
      members: 1256,
      location: 'San Francisco, CA',
      isPublic: true,
      isTrending: false,
      isJoined: true,
      avatar: '/placeholder.svg',
      tags: ['Coffee', 'Cafes', 'Reviews'],
      lastActivity: '30 minutes ago',
      rating: 4.6
    },
    {
      id: '3',
      name: 'Digital Nomads Hub',
      description: 'Connect with fellow digital nomads, share travel tips, and find co-working spaces around the world.',
      category: 'Travel',
      members: 5432,
      location: 'Global',
      isPublic: true,
      isTrending: true,
      isJoined: false,
      avatar: '/placeholder.svg',
      tags: ['Remote Work', 'Travel', 'Networking'],
      lastActivity: '1 hour ago',
      rating: 4.9
    },
    {
      id: '4',
      name: 'Local Hiking Group',
      description: 'Weekly hiking adventures in beautiful trails. All skill levels welcome!',
      category: 'Sports',
      members: 324,
      location: 'Denver, CO',
      isPublic: true,
      isTrending: false,
      isJoined: true,
      avatar: '/placeholder.svg',
      tags: ['Hiking', 'Outdoors', 'Fitness'],
      lastActivity: '5 hours ago',
      rating: 4.7
    }
  ];

  const categories = ['all', 'Technology', 'Lifestyle', 'Travel', 'Sports', 'Business', 'Arts', 'Gaming'];

  const filteredGroups = mockGroups.filter(group => {
    const matchesSearch = group.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         group.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         group.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || group.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleJoinGroup = (groupId: string) => {
    const group = mockGroups.find(g => g.id === groupId);
    toast({
      title: "Joined Group",
      description: `You've successfully joined "${group?.name}".`,
    });
  };

  const handleLeaveGroup = (groupId: string) => {
    const group = mockGroups.find(g => g.id === groupId);
    toast({
      title: "Left Group",
      description: `You've left "${group?.name}".`,
    });
  };

  const handleCreateGroup = () => {
    toast({
      title: "Create Group",
      description: "Opening group creation form...",
    });
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-3 h-3 ${i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  return (
    <div className="h-full flex flex-col space-y-4">
      {/* Search and Filters */}
      <div className="space-y-3">
        <div className="flex space-x-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search groups..."
              className="pl-10"
            />
          </div>
          <Button onClick={handleCreateGroup} className="bg-green-500 hover:bg-green-600">
            <Plus className="w-4 h-4 mr-2" />
            Create
          </Button>
        </div>

        <div className="flex space-x-2 overflow-x-auto">
          {categories.map((category) => (
            <Button
              key={category}
              onClick={() => setSelectedCategory(category)}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              className="whitespace-nowrap"
            >
              {category === 'all' ? 'All Categories' : category}
            </Button>
          ))}
        </div>
      </div>

      {/* Groups List */}
      <Tabs defaultValue="discover" className="flex-1">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="discover">
            <Trending className="w-4 h-4 mr-2" />
            Discover
          </TabsTrigger>
          <TabsTrigger value="joined">
            <Users className="w-4 h-4 mr-2" />
            Joined
          </TabsTrigger>
          <TabsTrigger value="nearby">
            <MapPin className="w-4 h-4 mr-2" />
            Nearby
          </TabsTrigger>
        </TabsList>

        <TabsContent value="discover" className="flex-1">
          <ScrollArea className="h-full">
            <div className="space-y-4">
              {filteredGroups.map((group) => (
                <div key={group.id} className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-start space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-purple-500 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Users className="w-8 h-8 text-white" />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-semibold text-gray-900 flex items-center">
                            {group.name}
                            {group.isTrending && (
                              <Badge variant="secondary" className="ml-2 bg-orange-100 text-orange-800">
                                <Trending className="w-3 h-3 mr-1" />
                                Trending
                              </Badge>
                            )}
                          </h3>
                          <div className="flex items-center space-x-2 text-sm text-gray-600">
                            <span>{group.members.toLocaleString()} members</span>
                            {group.location && (
                              <>
                                <span>•</span>
                                <span className="flex items-center">
                                  <MapPin className="w-3 h-3 mr-1" />
                                  {group.location}
                                </span>
                              </>
                            )}
                          </div>
                        </div>
                        
                        <Button
                          onClick={() => group.isJoined ? handleLeaveGroup(group.id) : handleJoinGroup(group.id)}
                          size="sm"
                          variant={group.isJoined ? "outline" : "default"}
                          className={group.isJoined ? "" : "bg-blue-500 hover:bg-blue-600"}
                        >
                          {group.isJoined ? 'Joined' : 'Join'}
                        </Button>
                      </div>
                      
                      <p className="text-sm text-gray-600 mb-3 line-clamp-2">{group.description}</p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex flex-wrap gap-1">
                          {group.tags.slice(0, 3).map((tag, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        
                        <div className="flex items-center space-x-3 text-xs text-gray-500">
                          <div className="flex items-center space-x-1">
                            {renderStars(group.rating)}
                            <span>{group.rating}</span>
                          </div>
                          <div className="flex items-center">
                            <Clock className="w-3 h-3 mr-1" />
                            {group.lastActivity}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </TabsContent>

        <TabsContent value="joined" className="flex-1">
          <ScrollArea className="h-full">
            <div className="space-y-4">
              {filteredGroups.filter(group => group.isJoined).map((group) => (
                <div key={group.id} className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-purple-500 rounded-lg flex items-center justify-center">
                        <Users className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">{group.name}</h3>
                        <p className="text-sm text-gray-600">{group.members.toLocaleString()} members</p>
                      </div>
                    </div>
                    <Button size="sm" className="bg-blue-500 hover:bg-blue-600">
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Open Chat
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </TabsContent>

        <TabsContent value="nearby" className="flex-1">
          <ScrollArea className="h-full">
            <div className="space-y-4">
              {filteredGroups.filter(group => group.location !== 'Global').map((group) => (
                <div key={group.id} className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-blue-500 rounded-lg flex items-center justify-center">
                        <MapPin className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900">{group.name}</h3>
                        <p className="text-sm text-gray-600">{group.location} • {group.members.toLocaleString()} members</p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline">
                      View Details
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default CommunityGroups;
