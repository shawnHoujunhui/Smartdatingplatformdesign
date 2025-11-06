import { Heart, Users, Sparkles, Shield, MessageCircle, Star } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

type HomePageProps = {
  onNavigate: (page: string) => void;
  isAuthenticated: boolean;
};

export default function HomePage({ onNavigate, isAuthenticated }: HomePageProps) {
  const features = [
    {
      icon: Users,
      title: 'Smart Matching',
      description: 'Our intelligent algorithm finds compatible matches based on your interests and preferences.'
    },
    {
      icon: Shield,
      title: 'Safe & Secure',
      description: 'Your privacy and security are our top priorities with verified profiles and secure messaging.'
    },
    {
      icon: MessageCircle,
      title: 'Real-time Chat',
      description: 'Connect instantly with your matches through our seamless live chat feature.'
    },
    {
      icon: Star,
      title: 'Verified Reviews',
      description: 'Read genuine feedback from other users to make informed connections.'
    }
  ];

  return (
    <div className="min-h-[calc(100vh-4rem)]">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="relative">
                <Heart className="w-20 h-20 text-pink-500 fill-pink-500 animate-pulse" />
                <Sparkles className="w-8 h-8 text-purple-500 absolute -top-2 -right-2" />
              </div>
            </div>
            <h1 className="text-pink-600 mb-4">
              Find Your Perfect Match
            </h1>
            <p className="text-gray-600 max-w-2xl mx-auto mb-8">
              Welcome to SmartMatch - where meaningful connections begin. Our intelligent platform uses advanced matching algorithms to help you find compatible partners based on your interests, hobbies, and preferences.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {isAuthenticated ? (
                <>
                  <Button 
                    onClick={() => onNavigate('catalogue')}
                    size="lg"
                    className="bg-pink-500 hover:bg-pink-600"
                  >
                    Browse Profiles
                  </Button>
                  <Button 
                    onClick={() => onNavigate('matching')}
                    size="lg"
                    variant="outline"
                  >
                    View My Matches
                  </Button>
                </>
              ) : (
                <>
                  <Button 
                    onClick={() => onNavigate('auth')}
                    size="lg"
                    className="bg-pink-500 hover:bg-pink-600"
                  >
                    Get Started
                  </Button>
                  <Button 
                    onClick={() => onNavigate('about')}
                    size="lg"
                    variant="outline"
                  >
                    Learn More
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white/50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-pink-600 mb-4">
              Why Choose SmartMatch?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our platform is designed with your success in mind, offering innovative features to help you find meaningful connections.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-pink-100 rounded-full mb-4">
                    <Icon className="w-8 h-8 text-pink-500" />
                  </div>
                  <h3 className="text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-pink-600 mb-4">
            Ready to Find Love?
          </h2>
          <p className="text-gray-600 mb-8">
            Join thousands of happy couples who found their perfect match through SmartMatch. Your journey to meaningful connections starts here.
          </p>
          {!isAuthenticated && (
            <Button 
              onClick={() => onNavigate('auth')}
              size="lg"
              className="bg-pink-500 hover:bg-pink-600"
            >
              Create Free Account
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
