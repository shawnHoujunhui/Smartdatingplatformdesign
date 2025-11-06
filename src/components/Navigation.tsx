import { Heart, Home, Users, Sparkles, MessageCircle, Star, Mail, Info, LogOut, LogIn } from 'lucide-react';
import { Button } from './ui/button';

type NavigationProps = {
  currentPage: string;
  onNavigate: (page: string) => void;
  isAuthenticated: boolean;
  onLogout: () => void;
};

export default function Navigation({ currentPage, onNavigate, isAuthenticated, onLogout }: NavigationProps) {
  const navItems = [
    { id: 'home', label: 'Home', icon: Home, public: true },
    { id: 'catalogue', label: 'Browse', icon: Users, public: false },
    { id: 'matching', label: 'Matches', icon: Sparkles, public: false },
    { id: 'chat', label: 'Chat', icon: MessageCircle, public: false },
    { id: 'reviews', label: 'Reviews', icon: Star, public: false },
    { id: 'about', label: 'About', icon: Info, public: true },
    { id: 'contact', label: 'Contact', icon: Mail, public: true },
  ];

  return (
    <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <Heart className="w-8 h-8 text-pink-500 fill-pink-500" />
            <span className="text-pink-600">SmartMatch</span>
          </div>
          
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              if (!item.public && !isAuthenticated) return null;
              
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                    currentPage === item.id
                      ? 'bg-pink-100 text-pink-600'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            {isAuthenticated ? (
              <Button 
                onClick={onLogout} 
                variant="outline" 
                size="sm"
                className="flex items-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </Button>
            ) : (
              <Button 
                onClick={() => onNavigate('auth')} 
                size="sm"
                className="flex items-center gap-2 bg-pink-500 hover:bg-pink-600"
              >
                <LogIn className="w-4 h-4" />
                Login
              </Button>
            )}
          </div>
        </div>

        {/* Mobile menu */}
        <div className="md:hidden pb-3 flex gap-2 overflow-x-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            if (!item.public && !isAuthenticated) return null;
            
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm whitespace-nowrap ${
                  currentPage === item.id
                    ? 'bg-pink-100 text-pink-600'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
