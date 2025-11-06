import { useState } from 'react';
import HomePage from './components/HomePage';
import AuthPage from './components/AuthPage';
import UserCatalogue from './components/UserCatalogue';
import MatchingSystem from './components/MatchingSystem';
import ChatPage from './components/ChatPage';
import ReviewsPage from './components/ReviewsPage';
import ContactPage from './components/ContactPage';
import AboutPage from './components/AboutPage';
import Navigation from './components/Navigation';

export type User = {
  id: string;
  name: string;
  age: number;
  gender: string;
  location: string;
  hobbies: string[];
  interests: string[];
  bio: string;
  image: string;
};

export type Match = {
  userId: string;
  timestamp: Date;
};

export type Message = {
  id: string;
  senderId: string;
  receiverId: string;
  text: string;
  timestamp: Date;
};

export type Review = {
  id: string;
  userId: string;
  matchedUserId: string;
  rating: number;
  comment: string;
  timestamp: Date;
};

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [matches, setMatches] = useState<Match[]>([]);
  const [selectedChatUser, setSelectedChatUser] = useState<User | null>(null);

  const handleLogin = (username: string) => {
    // Mock login - in real app this would authenticate with backend
    const mockUser: User = {
      id: 'current-user',
      name: username,
      age: 28,
      gender: 'Other',
      location: 'New York, NY',
      hobbies: ['Reading', 'Gaming', 'Cooking'],
      interests: ['Technology', 'Travel', 'Music'],
      bio: 'Looking for meaningful connections!',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop'
    };
    setCurrentUser(mockUser);
    setIsAuthenticated(true);
    setCurrentPage('catalogue');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    setMatches([]);
    setCurrentPage('home');
  };

  const handleMatch = (userId: string) => {
    setMatches([...matches, { userId, timestamp: new Date() }]);
  };

  const handleStartChat = (user: User) => {
    setSelectedChatUser(user);
    setCurrentPage('chat');
  };

  const renderPage = () => {
    if (!isAuthenticated && currentPage !== 'home' && currentPage !== 'about' && currentPage !== 'contact') {
      return <AuthPage onLogin={handleLogin} />;
    }

    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={setCurrentPage} isAuthenticated={isAuthenticated} />;
      case 'auth':
        return <AuthPage onLogin={handleLogin} />;
      case 'catalogue':
        return <UserCatalogue currentUser={currentUser} matches={matches} onStartChat={handleStartChat} />;
      case 'matching':
        return <MatchingSystem currentUser={currentUser} matches={matches} onMatch={handleMatch} onStartChat={handleStartChat} />;
      case 'chat':
        return <ChatPage currentUser={currentUser} selectedUser={selectedChatUser} matches={matches} onSelectUser={handleStartChat} />;
      case 'reviews':
        return <ReviewsPage currentUser={currentUser} />;
      case 'contact':
        return <ContactPage />;
      case 'about':
        return <AboutPage />;
      default:
        return <HomePage onNavigate={setCurrentPage} isAuthenticated={isAuthenticated} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      <Navigation 
        currentPage={currentPage} 
        onNavigate={setCurrentPage} 
        isAuthenticated={isAuthenticated}
        onLogout={handleLogout}
      />
      <main>
        {renderPage()}
      </main>
    </div>
  );
}

export default App;
