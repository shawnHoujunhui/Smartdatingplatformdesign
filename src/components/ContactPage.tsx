import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Card } from './ui/card';
import { Label } from './ui/label';
import { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email Us',
      content: 'support@smartmatch.com',
      link: 'mailto:support@smartmatch.com'
    },
    {
      icon: Phone,
      title: 'Call Us',
      content: '+1 (555) 123-4567',
      link: 'tel:+15551234567'
    },
    {
      icon: MapPin,
      title: 'Visit Us',
      content: '123 Dating Street, Love City, LC 12345',
      link: '#'
    },
    {
      icon: Clock,
      title: 'Business Hours',
      content: 'Mon-Fri: 9AM-6PM PST',
      link: '#'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8 text-center">
        <h1 className="text-pink-600 mb-2">
          Contact Us
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Have questions or need support? We're here to help! Reach out to us through any of the channels below or use the contact form.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Contact Information */}
        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="text-gray-900 mb-6">Get In Touch</h3>
            <div className="space-y-4">
              {contactInfo.map((item, index) => {
                const Icon = item.icon;
                return (
                  <a
                    key={index}
                    href={item.link}
                    className="flex items-start gap-4 p-4 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex-shrink-0 w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center">
                      <Icon className="w-5 h-5 text-pink-500" />
                    </div>
                    <div>
                      <p className="text-gray-900 text-sm mb-1">{item.title}</p>
                      <p className="text-gray-600 text-sm">{item.content}</p>
                    </div>
                  </a>
                );
              })}
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-pink-50 to-purple-50">
            <h3 className="text-gray-900 mb-2">Need Immediate Help?</h3>
            <p className="text-sm text-gray-600 mb-4">
              Check out our FAQ section or browse our help center for quick answers to common questions.
            </p>
            <Button variant="outline" className="w-full">
              Visit Help Center
            </Button>
          </Card>
        </div>

        {/* Contact Form */}
        <Card className="lg:col-span-2 p-6">
          <h3 className="text-gray-900 mb-6">Send Us a Message</h3>
          
          {submitted ? (
            <div className="text-center py-12">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                <Send className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-gray-900 mb-2">Message Sent!</h3>
              <p className="text-gray-600">
                Thank you for contacting us. We'll get back to you within 24 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input
                  id="subject"
                  placeholder="How can we help you?"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  placeholder="Tell us more about your inquiry..."
                  rows={6}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  type="submit"
                  className="flex-1 bg-pink-500 hover:bg-pink-600"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Send Message
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setFormData({ name: '', email: '', subject: '', message: '' })}
                >
                  Clear Form
                </Button>
              </div>

              <p className="text-sm text-gray-500 text-center">
                By submitting this form, you agree to our Privacy Policy and Terms of Service.
              </p>
            </form>
          )}
        </Card>
      </div>

      {/* FAQ Section */}
      <Card className="mt-8 p-8">
        <h3 className="text-gray-900 mb-6 text-center">Frequently Asked Questions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-gray-900 mb-2">How do I reset my password?</h4>
            <p className="text-sm text-gray-600">
              Click on "Forgot Password" on the login page and follow the instructions sent to your email.
            </p>
          </div>
          <div>
            <h4 className="text-gray-900 mb-2">How does the matching algorithm work?</h4>
            <p className="text-sm text-gray-600">
              Our algorithm analyzes your interests, hobbies, and preferences to find compatible matches.
            </p>
          </div>
          <div>
            <h4 className="text-gray-900 mb-2">Is my data secure?</h4>
            <p className="text-sm text-gray-600">
              Yes! We use industry-standard encryption and security measures to protect your information.
            </p>
          </div>
          <div>
            <h4 className="text-gray-900 mb-2">Can I delete my account?</h4>
            <p className="text-sm text-gray-600">
              Yes, you can delete your account anytime from your settings page.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
