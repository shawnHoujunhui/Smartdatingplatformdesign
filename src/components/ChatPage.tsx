import { useState, useEffect, useRef } from 'react';
import { Send, MoreVertical, Heart, ArrowLeft } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { ScrollArea } from './ui/scroll-area';
import { User, Match, Message } from '../App';

type ChatPageProps = {
  currentUser: User | null;
  selectedUser: User | null;
  matches: Match[];
  onSelectUser: (user: User) => void;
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
    bio: 'Adventure seeker',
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
    bio: 'Tech enthusiast',
    image: 'https://images.unsplash.com/photo-1680557345345-6f9ef109d252?w=400&h=400&fit=crop'
  }
];

const generateMockMessages = (userId: string): Message[] => {
  return [
    {
      id: '1',
      senderId: userId,
      receiverId: 'current-user',
      text: 'Hey! Thanks for matching with me! 👋',
      timestamp: new Date(Date.now() - 3600000)
    },
    {
      id: '2',
      senderId: 'current-user',
      receiverId: userId,
      text: 'Hi! Nice to meet you! I saw we have similar interests.',
      timestamp: new Date(Date.now() - 3000000)
    },
    {
      id: '3',
      senderId: userId,
      receiverId: 'current-user',
      text: 'Yeah! I love hiking too. Do you have any favorite trails?',
      timestamp: new Date(Date.now() - 2400000)
    },
    {
      id: '4',
      senderId: 'current-user',
      receiverId: userId,
      text: 'I really enjoy trails in the national parks. How about you?',
      timestamp: new Date(Date.now() - 1800000)
    }
  ];
};

export default function ChatPage({ currentUser, selectedUser, matches, onSelectUser }: ChatPageProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [activeChat, setActiveChat] = useState<User | null>(selectedUser);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const matchedUsers = mockUsers.filter(user => 
    matches.some(match => match.userId === user.id)
  );

  useEffect(() => {
    if (activeChat) {
      setMessages(generateMockMessages(activeChat.id));
    }
  }, [activeChat]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !activeChat || !currentUser) return;

    const message: Message = {
      id: Date.now().toString(),
      senderId: currentUser.id,
      receiverId: activeChat.id,
      text: newMessage,
      timestamp: new Date()
    };

    setMessages([...messages, message]);
    setNewMessage('');

    // Simulate response after 2 seconds
    setTimeout(() => {
      const response: Message = {
        id: (Date.now() + 1).toString(),
        senderId: activeChat.id,
        receiverId: currentUser.id,
        text: 'Thanks for your message! This is a demo response. 😊',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, response]);
    }, 2000);
  };

  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    }).format(date);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-pink-600 mb-2">
          Messages
        </h1>
        <p className="text-gray-600">
          Chat with your matches in real-time
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-16rem)]">
        {/* Conversations List */}
        <Card className="p-4 overflow-hidden flex flex-col">
          <h3 className="text-gray-900 mb-4">Conversations</h3>
          <ScrollArea className="flex-1">
            {matchedUsers.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-sm text-gray-500">No conversations yet</p>
              </div>
            ) : (
              <div className="space-y-2">
                {matchedUsers.map((user) => (
                  <button
                    key={user.id}
                    onClick={() => setActiveChat(user)}
                    className={`w-full p-3 rounded-lg text-left transition-colors ${
                      activeChat?.id === user.id
                        ? 'bg-pink-100'
                        : 'hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <img
                          src={user.image}
                          alt={user.name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm truncate">{user.name}</p>
                        <p className="text-xs text-gray-500 truncate">
                          Click to start chatting
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </ScrollArea>
        </Card>

        {/* Chat Window */}
        <Card className="lg:col-span-2 flex flex-col overflow-hidden">
          {activeChat ? (
            <>
              {/* Chat Header */}
              <div className="p-4 border-b flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="lg:hidden"
                    onClick={() => setActiveChat(null)}
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </Button>
                  <img
                    src={activeChat.image}
                    alt={activeChat.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <p>{activeChat.name}</p>
                    <p className="text-xs text-gray-500">Online</p>
                  </div>
                </div>
                <Button variant="ghost" size="sm">
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </div>

              {/* Messages */}
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-4">
                  {messages.map((message) => {
                    const isSent = message.senderId === currentUser?.id;
                    return (
                      <div
                        key={message.id}
                        className={`flex ${isSent ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[70%] rounded-lg px-4 py-2 ${
                            isSent
                              ? 'bg-pink-500 text-white'
                              : 'bg-gray-100 text-gray-900'
                          }`}
                        >
                          <p className="text-sm">{message.text}</p>
                          <p
                            className={`text-xs mt-1 ${
                              isSent ? 'text-pink-100' : 'text-gray-500'
                            }`}
                          >
                            {formatTime(message.timestamp)}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                  <div ref={messagesEndRef} />
                </div>
              </ScrollArea>

              {/* Message Input */}
              <form onSubmit={handleSendMessage} className="p-4 border-t">
                <div className="flex gap-2">
                  <Input
                    placeholder="Type a message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    className="flex-1"
                  />
                  <Button
                    type="submit"
                    className="bg-pink-500 hover:bg-pink-600"
                    disabled={!newMessage.trim()}
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </form>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <Heart className="w-16 h-16 text-pink-200 mx-auto mb-4" />
                <p className="text-gray-500">Select a conversation to start chatting</p>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
