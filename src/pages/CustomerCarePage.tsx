import React from 'react';
import { MessageCircle, Clock, Phone, Mail, ExternalLink, HelpCircle, Users, Zap } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

const CustomerCarePage: React.FC = () => {
  const handleTelegramSupport = () => {
    window.open('https://t.me/Taskafrikcustomerservice', '_blank', 'noopener,noreferrer');
  };

  const faqs = [
    {
      question: "How do I activate my TaskAfrik account?",
      answer: "You need to purchase a TAC (TaskAfrik Activation Code) for ₦14,000. This one-time payment unlocks all features and allows you to start earning."
    },
    {
      question: "How long does it take to receive my earnings?",
      answer: "Withdrawals are processed instantly via Paystack. Funds typically reach your bank account within minutes of approval."
    },
    {
      question: "What is the minimum withdrawal amount?",
      answer: "The minimum withdrawal amount is ₦1,000. You can withdraw your earnings anytime once you reach this threshold."
    },
    {
      question: "How do I complete tasks?",
      answer: "After activating your account, browse available tasks, click 'Start Task', follow the instructions, and submit proof of completion for review."
    },
    {
      question: "Why was my task submission rejected?",
      answer: "Tasks may be rejected if instructions weren't followed correctly or proof is insufficient. Contact support for specific feedback."
    },
    {
      question: "Can I use TaskAfrik on multiple devices?",
      answer: "Yes! You can access your account from any device. Download our mobile app for the best experience on smartphones."
    }
  ];

  const supportChannels = [
    {
      title: "Telegram Support",
      description: "Get instant help from our support team",
      icon: <MessageCircle className="h-6 w-6 text-blue-500" />,
      action: "Chat Now",
      onClick: handleTelegramSupport,
      available: "24/7 Available",
      primary: true
    },
    {
      title: "Response Time",
      description: "Average response time",
      icon: <Clock className="h-6 w-6 text-green-500" />,
      action: "< 5 minutes",
      available: "During business hours",
      primary: false
    }
  ];

  return (
    <div className="pt-16 md:pl-64">
      <div className="pb-4">
        <h1 className="text-2xl font-bold text-gray-900">Customer Care</h1>
        <p className="text-gray-600 mt-1">Get help and support for your TaskAfrik experience</p>
      </div>

      {/* Hero Section */}
      <Card className="mb-6 bg-gradient-to-r from-blue-500 to-purple-600 border-0 text-white">
        <CardContent className="p-8 text-center">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
              <MessageCircle className="h-8 w-8 text-white" />
            </div>
          </div>
          <h2 className="text-2xl font-bold mb-2">Need Help?</h2>
          <p className="text-blue-100 mb-6">
            Our customer support team is here to help you succeed on TaskAfrik
          </p>
          <Button
            variant="secondary"
            size="lg"
            onClick={handleTelegramSupport}
            leftIcon={<MessageCircle size={20} />}
            className="bg-white text-blue-600 hover:bg-gray-100"
          >
            Contact Support on Telegram
          </Button>
        </CardContent>
      </Card>

      {/* Support Channels */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {supportChannels.map((channel, index) => (
          <Card key={index} className={channel.primary ? 'border-blue-200 bg-blue-50' : ''}>
            <CardContent className="p-6">
              <div className="flex items-start">
                <div className="mr-4">
                  {channel.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">{channel.title}</h3>
                  <p className="text-gray-600 text-sm mb-2">{channel.description}</p>
                  <p className="text-xs text-gray-500 mb-3">{channel.available}</p>
                  {channel.onClick ? (
                    <Button
                      variant={channel.primary ? "primary" : "outline"}
                      size="sm"
                      onClick={channel.onClick}
                      leftIcon={<ExternalLink size={14} />}
                    >
                      {channel.action}
                    </Button>
                  ) : (
                    <span className="text-sm font-medium text-green-600">{channel.action}</span>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => window.location.href = '/boost'}>
          <CardContent className="p-6 text-center">
            <Zap className="h-8 w-8 text-warning-500 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">Account Issues</h3>
            <p className="text-sm text-gray-600">TAC activation, login problems, account verification</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => window.location.href = '/wallet'}>
          <CardContent className="p-6 text-center">
            <Phone className="h-8 w-8 text-success-500 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">Payment Issues</h3>
            <p className="text-sm text-gray-600">Withdrawal problems, payment failures, balance issues</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => window.location.href = '/tasks'}>
          <CardContent className="p-6 text-center">
            <Users className="h-8 w-8 text-primary-500 mx-auto mb-3" />
            <h3 className="font-semibold text-gray-900 mb-2">Task Help</h3>
            <p className="text-sm text-gray-600">Task completion, submission issues, earnings questions</p>
          </CardContent>
        </Card>
      </div>

      {/* FAQ Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <HelpCircle className="h-5 w-5 mr-2" />
            Frequently Asked Questions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="border-b border-gray-200 pb-4 last:border-b-0 last:pb-0">
                <h3 className="font-medium text-gray-900 mb-2">{faq.question}</h3>
                <p className="text-gray-600 text-sm">{faq.answer}</p>
              </div>
            ))}
          </div>
          
          <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex items-start">
              <MessageCircle className="h-5 w-5 text-blue-500 mt-0.5 mr-3" />
              <div>
                <h4 className="font-medium text-blue-900 mb-1">Still need help?</h4>
                <p className="text-blue-700 text-sm mb-3">
                  Can't find the answer you're looking for? Our support team is ready to help you.
                </p>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={handleTelegramSupport}
                  leftIcon={<MessageCircle size={14} />}
                >
                  Contact Support
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CustomerCarePage;