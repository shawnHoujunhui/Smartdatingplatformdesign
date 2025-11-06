import { useState, useMemo } from 'react';
import { Search, Filter, MapPin, Heart } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { User, Match } from '../App';
import UserProfileCard from './UserProfileCard';

type UserCatalogueProps = {
  currentUser: User | null;
  matches: Match[];
  onStartChat: (user: User) => void;
};

const mockUsers: User[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    age: 26,
    gender: 'Female',
    location: 'Los Angeles, CA',
    hobbies: ['Photography', 'Hiking', 'Yoga'],
    interests: ['Travel', 'Art', 'Fitness'],
    bio: 'Adventure seeker and photography enthusiast. Love exploring new places and meeting new people!',
    image: 'https://images.unsplash.com/photo-1745434159123-4908d0b9df94?w=400&h=400&fit=crop'
  },
  {
    id: '2',
    name: 'Michael Chen',
    age: 29,
    gender: 'Male',
    location: 'San Francisco, CA',
    hobbies: ['Cooking', 'Gaming', 'Reading'],
    interests: ['Technology', 'Food', 'Music'],
    bio: 'Tech professional who loves to cook and explore new restaurants. Looking for someone to share adventures with!',
    image: 'https://images.unsplash.com/photo-1680557345345-6f9ef109d252?w=400&h=400&fit=crop'
  },
  {
    id: '3',
    name: 'Emma Williams',
    age: 24,
    gender: 'Female',
    location: 'New York, NY',
    hobbies: ['Dancing', 'Shopping', 'Coffee'],
    interests: ['Fashion', 'Music', 'Travel'],
    bio: 'Dance instructor with a passion for life. Always up for coffee dates and good conversations.',
    image: 'https://images.unsplash.com/photo-1716827172706-9f4c36b039eb?w=400&h=400&fit=crop'
  },
  {
    id: '4',
    name: 'James Rodriguez',
    age: 31,
    gender: 'Male',
    location: 'Chicago, IL',
    hobbies: ['Sports', 'Movies', 'Traveling'],
    interests: ['Fitness', 'Culture', 'Food'],
    bio: 'Sports enthusiast and movie buff. Seeking someone who enjoys both active dates and cozy movie nights.',
    image: 'https://images.unsplash.com/photo-1672685667592-0392f458f46f?w=400&h=400&fit=crop'
  },
  {
    id: '5',
    name: 'Olivia Martinez',
    age: 27,
    gender: 'Female',
    location: 'Austin, TX',
    hobbies: ['Music', 'Hiking', 'Painting'],
    interests: ['Art', 'Nature', 'Wellness'],
    bio: 'Artist and nature lover. Looking for genuine connections and meaningful conversations.',
    image: 'https://images.unsplash.com/photo-1553969732-9cb8664f822f?w=400&h=400&fit=crop'
  },
  {
    id: '6',
    name: 'David Park',
    age: 28,
    gender: 'Male',
    location: 'Seattle, WA',
    hobbies: ['Photography', 'Coffee', 'Running'],
    interests: ['Technology', 'Travel', 'Photography'],
    bio: 'Software engineer who loves capturing moments. Always ready for spontaneous adventures!',
    image: 'https://images.unsplash.com/photo-1551524779-dc6cc00eb2bb?w=400&h=400&fit=crop'
  }
];

export default function UserCatalogue({ currentUser, matches, onStartChat }: UserCatalogueProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [ageFilter, setAgeFilter] = useState('all');
  const [genderFilter, setGenderFilter] = useState('all');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const filteredUsers = useMemo(() => {
    return mockUsers.filter(user => {
      // Exclude current user
      if (currentUser && user.id === currentUser.id) return false;

      // Search filter
      const matchesSearch = searchQuery === '' || 
        user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.hobbies.some(h => h.toLowerCase().includes(searchQuery.toLowerCase())) ||
        user.interests.some(i => i.toLowerCase().includes(searchQuery.toLowerCase())) ||
        user.location.toLowerCase().includes(searchQuery.toLowerCase());

      // Age filter
      const matchesAge = ageFilter === 'all' ||
        (ageFilter === '18-25' && user.age >= 18 && user.age <= 25) ||
        (ageFilter === '26-30' && user.age >= 26 && user.age <= 30) ||
        (ageFilter === '31-35' && user.age >= 31 && user.age <= 35) ||
        (ageFilter === '36+' && user.age >= 36);

      // Gender filter
      const matchesGender = genderFilter === 'all' || user.gender === genderFilter;

      return matchesSearch && matchesAge && matchesGender;
    });
  }, [searchQuery, ageFilter, genderFilter, currentUser]);

  const isMatched = (userId: string) => {
    return matches.some(match => match.userId === userId);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-pink-600 mb-2">
          Browse Profiles
        </h1>
        <p className="text-gray-600">
          Discover people who share your interests and passions
        </p>
      </div>

      {/* Filters */}
      <Card className="p-6 mb-8">
        <div className="flex items-center gap-2 mb-4">
          <Filter className="w-5 h-5 text-gray-500" />
          <span>Search & Filter</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search by name, hobbies, interests..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={ageFilter} onValueChange={setAgeFilter}>
            <SelectTrigger>
              <SelectValue placeholder="Age Range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Ages</SelectItem>
              <SelectItem value="18-25">18-25</SelectItem>
              <SelectItem value="26-30">26-30</SelectItem>
              <SelectItem value="31-35">31-35</SelectItem>
              <SelectItem value="36+">36+</SelectItem>
            </SelectContent>
          </Select>
          <Select value={genderFilter} onValueChange={setGenderFilter}>
            <SelectTrigger>
              <SelectValue placeholder="Gender" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Genders</SelectItem>
              <SelectItem value="Male">Male</SelectItem>
              <SelectItem value="Female">Female</SelectItem>
              <SelectItem value="Other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </Card>

      {/* User Grid */}
      {filteredUsers.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500">No users found matching your criteria</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredUsers.map((user) => (
            <Card key={user.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-square overflow-hidden">
                <img
                  src={user.image}
                  alt={user.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-gray-900">{user.name}, {user.age}</h3>
                    <div className="flex items-center gap-1 text-sm text-gray-500">
                      <MapPin className="w-3 h-3" />
                      {user.location}
                    </div>
                  </div>
                  {isMatched(user.id) && (
                    <Badge variant="secondary" className="bg-pink-100 text-pink-600">
                      <Heart className="w-3 h-3 mr-1 fill-pink-600" />
                      Matched
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">{user.bio}</p>
                <div className="flex flex-wrap gap-1 mb-3">
                  {user.hobbies.slice(0, 3).map((hobby, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {hobby}
                    </Badge>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Button
                    onClick={() => setSelectedUser(user)}
                    variant="outline"
                    size="sm"
                    className="flex-1"
                  >
                    View Profile
                  </Button>
                  {isMatched(user.id) && (
                    <Button
                      onClick={() => onStartChat(user)}
                      size="sm"
                      className="flex-1 bg-pink-500 hover:bg-pink-600"
                    >
                      Message
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Profile Modal */}
      {selectedUser && (
        <UserProfileCard
          user={selectedUser}
          isMatched={isMatched(selectedUser.id)}
          onClose={() => setSelectedUser(null)}
          onChat={() => {
            onStartChat(selectedUser);
            setSelectedUser(null);
          }}
        />
      )}
    </div>
  );
}
