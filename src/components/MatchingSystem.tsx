import { useState } from 'react';
import { Heart, X, Sparkles, MessageCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { User, Match } from '../App';

type MatchingSystemProps = {
  currentUser: User | null;
  matches: Match[];
  onMatch: (userId: string) => void;
  onStartChat: (user: User) => void;
};

const potentialMatches: User[] = [
  {
    id: '7',
    name: 'Sophie Anderson',
    age: 25,
    gender: 'Female',
    location: 'Boston, MA',
    hobbies: ['Reading', 'Yoga', 'Cooking'],
    interests: ['Literature', 'Health', 'Travel'],
    bio: 'Book lover and yoga enthusiast. Looking for someone who enjoys deep conversations and quiet evenings.',
    image: 'https://images.unsplash.com/photo-1745434159123-4908d0b9df94?w=600&h=800&fit=crop'
  },
  {
    id: '8',
    name: 'Alex Turner',
    age: 30,
    gender: 'Male',
    location: 'Portland, OR',
    hobbies: ['Music', 'Cycling', 'Cooking'],
    interests: ['Arts', 'Sustainability', 'Food'],
    bio: 'Musician and chef. Passionate about sustainability and creating memorable experiences.',
    image: 'https://images.unsplash.com/photo-1680557345345-6f9ef109d252?w=600&h=800&fit=crop'
  },
  {
    id: '9',
    name: 'Rachel Kim',
    age: 27,
    gender: 'Female',
    location: 'Miami, FL',
    hobbies: ['Dancing', 'Beach', 'Photography'],
    interests: ['Fashion', 'Travel', 'Art'],
    bio: 'Beach lover and photography enthusiast. Always up for dancing and exploring new places!',
    image: 'https://images.unsplash.com/photo-1716827172706-9f4c36b039eb?w=600&h=800&fit=crop'
  }
];

export default function MatchingSystem({ currentUser, matches, onMatch, onStartChat }: MatchingSystemProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnimation, setShowAnimation] = useState<'like' | 'pass' | null>(null);

  const matchedUsers = potentialMatches.filter(user => 
    matches.some(match => match.userId === user.id)
  );

  const currentPotentialMatch = potentialMatches[currentIndex];

  const handleLike = () => {
    if (!currentPotentialMatch) return;
    
    setShowAnimation('like');
    setTimeout(() => {
      onMatch(currentPotentialMatch.id);
      setShowAnimation(null);
      if (currentIndex < potentialMatches.length - 1) {
        setCurrentIndex(currentIndex + 1);
      }
    }, 500);
  };

  const handlePass = () => {
    setShowAnimation('pass');
    setTimeout(() => {
      setShowAnimation(null);
      if (currentIndex < potentialMatches.length - 1) {
        setCurrentIndex(currentIndex + 1);
      }
    }, 500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-pink-600 mb-2">
          Smart Matching
        </h1>
        <p className="text-gray-600">
          Discover your perfect matches based on compatibility
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Matching Interface */}
        <div className="lg:col-span-2">
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="w-5 h-5 text-pink-500" />
              <span>Find Your Match</span>
            </div>

            {currentPotentialMatch ? (
              <div className="relative">
                {/* Card Stack Effect */}
                <div className="relative">
                  <Card className={`overflow-hidden transition-all duration-500 ${
                    showAnimation === 'like' ? 'translate-x-full opacity-0 rotate-12' :
                    showAnimation === 'pass' ? '-translate-x-full opacity-0 -rotate-12' : ''
                  }`}>
                    <div className="aspect-[3/4] overflow-hidden relative">
                      <img
                        src={currentPotentialMatch.image}
                        alt={currentPotentialMatch.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white">
                        <h2>{currentPotentialMatch.name}, {currentPotentialMatch.age}</h2>
                        <p className="text-sm opacity-90">{currentPotentialMatch.location}</p>
                      </div>
                    </div>

                    <div className="p-6 space-y-4">
                      <p className="text-gray-600">{currentPotentialMatch.bio}</p>
                      
                      <div>
                        <p className="text-sm text-gray-500 mb-2">Hobbies</p>
                        <div className="flex flex-wrap gap-2">
                          {currentPotentialMatch.hobbies.map((hobby, index) => (
                            <Badge key={index} variant="secondary">
                              {hobby}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div>
                        <p className="text-sm text-gray-500 mb-2">Interests</p>
                        <div className="flex flex-wrap gap-2">
                          {currentPotentialMatch.interests.map((interest, index) => (
                            <Badge key={index} variant="outline">
                              {interest}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Card>
                </div>

                {/* Action Buttons */}
                <div className="flex justify-center gap-6 mt-6">
                  <Button
                    onClick={handlePass}
                    size="lg"
                    variant="outline"
                    className="w-16 h-16 rounded-full p-0 border-2 border-gray-300 hover:border-gray-400 hover:bg-gray-50"
                  >
                    <X className="w-8 h-8 text-gray-600" />
                  </Button>
                  <Button
                    onClick={handleLike}
                    size="lg"
                    className="w-16 h-16 rounded-full p-0 bg-pink-500 hover:bg-pink-600"
                  >
                    <Heart className="w-8 h-8 text-white" />
                  </Button>
                </div>

                <p className="text-center text-sm text-gray-500 mt-4">
                  {currentIndex + 1} of {potentialMatches.length}
                </p>
              </div>
            ) : (
              <div className="text-center py-12">
                <Sparkles className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">No more profiles to show</p>
                <Button
                  onClick={() => setCurrentIndex(0)}
                  className="mt-4 bg-pink-500 hover:bg-pink-600"
                >
                  Start Over
                </Button>
              </div>
            )}
          </Card>
        </div>

        {/* Matches List */}
        <div>
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-6">
              <Heart className="w-5 h-5 text-pink-500 fill-pink-500" />
              <span>Your Matches ({matchedUsers.length})</span>
            </div>

            {matchedUsers.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-sm text-gray-500">No matches yet. Start swiping!</p>
              </div>
            ) : (
              <div className="space-y-3">
                {matchedUsers.map((user) => (
                  <Card key={user.id} className="p-3 hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-3">
                      <img
                        src={user.image}
                        alt={user.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm truncate">{user.name}, {user.age}</p>
                        <p className="text-xs text-gray-500 truncate">{user.location}</p>
                      </div>
                      <Button
                        onClick={() => onStartChat(user)}
                        size="sm"
                        className="bg-pink-500 hover:bg-pink-600"
                      >
                        <MessageCircle className="w-4 h-4" />
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
