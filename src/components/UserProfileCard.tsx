import { X, MapPin, Briefcase, Heart, MessageCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { User } from '../App';

type UserProfileCardProps = {
  user: User;
  isMatched: boolean;
  onClose: () => void;
  onChat: () => void;
};

export default function UserProfileCard({ user, isMatched, onClose, onChat }: UserProfileCardProps) {
  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span>{user.name}'s Profile</span>
            <button
              onClick={onClose}
              className="rounded-full p-1 hover:bg-gray-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Profile Image */}
          <div className="aspect-video w-full overflow-hidden rounded-lg">
            <img
              src={user.image}
              alt={user.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Basic Info */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-gray-900">{user.name}, {user.age}</h2>
              {isMatched && (
                <Badge className="bg-pink-100 text-pink-600">
                  <Heart className="w-3 h-3 mr-1 fill-pink-600" />
                  Matched
                </Badge>
              )}
            </div>
            <div className="flex items-center gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                {user.location}
              </div>
              <div className="flex items-center gap-1">
                <Briefcase className="w-4 h-4" />
                {user.gender}
              </div>
            </div>
          </div>

          {/* Bio */}
          <div>
            <h3 className="text-gray-900 mb-2">About Me</h3>
            <p className="text-gray-600">{user.bio}</p>
          </div>

          {/* Hobbies */}
          <div>
            <h3 className="text-gray-900 mb-2">Hobbies</h3>
            <div className="flex flex-wrap gap-2">
              {user.hobbies.map((hobby, index) => (
                <Badge key={index} variant="secondary">
                  {hobby}
                </Badge>
              ))}
            </div>
          </div>

          {/* Interests */}
          <div>
            <h3 className="text-gray-900 mb-2">Interests</h3>
            <div className="flex flex-wrap gap-2">
              {user.interests.map((interest, index) => (
                <Badge key={index} variant="outline">
                  {interest}
                </Badge>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4 border-t">
            {isMatched ? (
              <Button
                onClick={onChat}
                className="flex-1 bg-pink-500 hover:bg-pink-600"
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                Send Message
              </Button>
            ) : (
              <Button
                onClick={onClose}
                variant="outline"
                className="flex-1"
              >
                <Heart className="w-4 h-4 mr-2" />
                Like Profile
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
