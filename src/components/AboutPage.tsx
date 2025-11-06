import { Heart, Target, Users, Shield, Sparkles, Award } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';

export default function AboutPage() {
  const values = [
    {
      icon: Heart,
      title: 'Authentic Connections',
      description: 'We believe in fostering genuine relationships based on shared values and interests.'
    },
    {
      icon: Shield,
      title: 'Privacy & Security',
      description: 'Your safety is our priority. We implement robust security measures to protect your data.'
    },
    {
      icon: Sparkles,
      title: 'Innovation',
      description: 'We continuously improve our matching algorithm using the latest technology.'
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Building a supportive and inclusive community where everyone feels welcome.'
    }
  ];

  const stats = [
    { number: '100K+', label: 'Active Users' },
    { number: '50K+', label: 'Successful Matches' },
    { number: '4.8/5', label: 'User Rating' },
    { number: '150+', label: 'Countries' }
  ];

  const team = [
    {
      name: 'Sarah Anderson',
      role: 'CEO & Founder',
      image: 'https://images.unsplash.com/photo-1745434159123-4908d0b9df94?w=300&h=300&fit=crop',
      bio: 'Passionate about helping people find meaningful connections.'
    },
    {
      name: 'Michael Chen',
      role: 'CTO',
      image: 'https://images.unsplash.com/photo-1680557345345-6f9ef109d252?w=300&h=300&fit=crop',
      bio: 'Leading our tech team to build innovative matching solutions.'
    },
    {
      name: 'Emma Williams',
      role: 'Head of Product',
      image: 'https://images.unsplash.com/photo-1716827172706-9f4c36b039eb?w=300&h=300&fit=crop',
      bio: 'Designing user experiences that create lasting connections.'
    },
    {
      name: 'David Rodriguez',
      role: 'Head of Marketing',
      image: 'https://images.unsplash.com/photo-1672685667592-0392f458f46f?w=300&h=300&fit=crop',
      bio: 'Spreading the word about meaningful online dating.'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-pink-100 rounded-full mb-6">
          <Heart className="w-10 h-10 text-pink-500 fill-pink-500" />
        </div>
        <h1 className="text-pink-600 mb-4">
          About SmartMatch
        </h1>
        <p className="text-gray-600 max-w-3xl mx-auto text-lg">
          We're on a mission to help people find meaningful connections through intelligent matching and authentic interactions. Founded in 2020, SmartMatch has grown to become a trusted platform for singles looking for genuine relationships.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
        {stats.map((stat, index) => (
          <Card key={index} className="p-6 text-center">
            <div className="text-3xl text-pink-600 mb-2">{stat.number}</div>
            <p className="text-gray-600">{stat.label}</p>
          </Card>
        ))}
      </div>

      {/* Mission & Vision */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        <Card className="p-8">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-pink-100 rounded-lg mb-4">
            <Target className="w-6 h-6 text-pink-500" />
          </div>
          <h2 className="text-gray-900 mb-4">Our Mission</h2>
          <p className="text-gray-600">
            To revolutionize online dating by creating a platform that prioritizes authentic connections over superficial interactions. We use advanced algorithms and thoughtful design to help people find partners who truly complement them.
          </p>
        </Card>

        <Card className="p-8">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mb-4">
            <Award className="w-6 h-6 text-purple-500" />
          </div>
          <h2 className="text-gray-900 mb-4">Our Vision</h2>
          <p className="text-gray-600">
            To become the world's most trusted dating platform where singles can safely and confidently find meaningful relationships. We envision a future where technology enhances human connection rather than replacing it.
          </p>
        </Card>
      </div>

      {/* Values */}
      <div className="mb-16">
        <h2 className="text-pink-600 text-center mb-12">
          Our Values
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-pink-100 rounded-full mb-4">
                  <Icon className="w-8 h-8 text-pink-500" />
                </div>
                <h3 className="text-gray-900 mb-2">{value.title}</h3>
                <p className="text-sm text-gray-600">{value.description}</p>
              </Card>
            );
          })}
        </div>
      </div>

      {/* How It Works */}
      <Card className="p-8 mb-16 bg-gradient-to-br from-pink-50 to-purple-50">
        <h2 className="text-pink-600 text-center mb-8">
          How SmartMatch Works
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-white rounded-full mb-4 text-pink-600">
              1
            </div>
            <h3 className="text-gray-900 mb-2">Create Your Profile</h3>
            <p className="text-sm text-gray-600">
              Sign up and tell us about yourself, your interests, and what you're looking for in a partner.
            </p>
          </div>
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-white rounded-full mb-4 text-pink-600">
              2
            </div>
            <h3 className="text-gray-900 mb-2">Get Smart Matches</h3>
            <p className="text-sm text-gray-600">
              Our algorithm analyzes compatibility and suggests matches based on shared interests and values.
            </p>
          </div>
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-white rounded-full mb-4 text-pink-600">
              3
            </div>
            <h3 className="text-gray-900 mb-2">Start Connecting</h3>
            <p className="text-sm text-gray-600">
              Chat with your matches, plan dates, and build meaningful relationships.
            </p>
          </div>
        </div>
      </Card>

      {/* Team */}
      <div className="mb-16">
        <h2 className="text-pink-600 text-center mb-4">
          Meet Our Team
        </h2>
        <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          We're a diverse team of passionate individuals dedicated to helping people find love and connection.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-square overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="text-gray-900">{member.name}</h3>
                <p className="text-sm text-pink-600 mb-2">{member.role}</p>
                <p className="text-sm text-gray-600">{member.bio}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* CTA */}
      <Card className="p-12 text-center bg-gradient-to-r from-pink-500 to-purple-500 text-white">
        <h2 className="mb-4">Ready to Find Your Match?</h2>
        <p className="mb-8 max-w-2xl mx-auto">
          Join thousands of singles who have found meaningful connections through SmartMatch. Your perfect match is waiting!
        </p>
        <Button size="lg" variant="secondary" className="bg-white text-pink-600 hover:bg-gray-100">
          Get Started Today
        </Button>
      </Card>
    </div>
  );
}
