import React from 'react';
import { Download, Smartphone, Zap, Shield, Globe, CheckCircle2, Star } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';

const DownloadAppPage: React.FC = () => {
  const handleDownloadAPK = () => {
    const timestamp = new Date().getTime(); // Cache-busting query parameter
    const link = document.createElement('a');
    link.href = `/taskafrik-latest.apk?v=${timestamp}`;
    link.setAttribute('download', 'TaskAfrik.apk');
    link.setAttribute('target', '_blank');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const features = [
    {
      icon: <Zap className="h-6 w-6 text-warning-500" />,
      title: 'Lightning Fast',
      description: 'Complete tasks on-the-go with our optimized mobile experience'
    },
    {
      icon: <Shield className="h-6 w-6 text-success-500" />,
      title: 'Secure & Safe',
      description: 'Your earnings and personal data are protected with bank-level security'
    },
    {
      icon: <Globe className="h-6 w-6 text-primary-500" />,
      title: 'Work Anywhere',
      description: 'Earn money from anywhere in the world, anytime you want'
    },
    {
      icon: <Smartphone className="h-6 w-6 text-error-500" />,
      title: 'Mobile Optimized',
      description: 'Designed specifically for mobile devices with intuitive touch controls'
    }
  ];

  const benefits = [
    'Instant notifications for new high-paying tasks',
    'Offline task completion and sync when connected',
    'Faster withdrawal processing',
    'Exclusive mobile-only bonus tasks',
    'Push notifications for earnings updates',
    'Biometric login for enhanced security'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-success-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center">
              <span className="text-primary-500 text-2xl font-bold">
                Task<span className="text-success-500">Afrik</span>
              </span>
            </Link>
            <Link to="/login">
              <Button variant="outline">Sign In</Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="w-24 h-24 bg-gradient-to-r from-primary-500 to-success-500 rounded-2xl flex items-center justify-center shadow-lg">
                <Smartphone className="h-12 w-12 text-white" />
              </div>
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-warning-500 rounded-full flex items-center justify-center">
                <Download className="h-4 w-4 text-white" />
              </div>
            </div>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Download TaskAfrik Mobile App
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Take your earning potential to the next level with our powerful mobile app. 
            Complete tasks faster, earn more, and manage your finances on-the-go.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              variant="primary"
              size="lg"
              onClick={handleDownloadAPK}
              leftIcon={<Download size={20} />}
              className="text-lg px-8 py-4"
            >
              Download APK (Android)
            </Button>
            <p className="text-sm text-gray-500">
              Free • 15MB • Compatible with Android 5.0+
            </p>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {features.map((feature, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex justify-center mb-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                    {feature.icon}
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Benefits Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-12">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Why Choose TaskAfrik Mobile?
            </h2>
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start">
                  <CheckCircle2 className="h-6 w-6 text-success-500 mr-3 mt-0.5 flex-shrink-0" />
                  <p className="text-gray-700">{benefit}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-r from-primary-500 to-success-500 rounded-2xl p-8 text-white">
              <div className="flex items-center mb-4">
                <Star className="h-6 w-6 text-warning-300 mr-2" />
                <span className="text-lg font-semibold">4.8/5 Rating</span>
              </div>
              <h3 className="text-2xl font-bold mb-4">
                Join 50,000+ Happy Users
              </h3>
              <p className="text-primary-100 mb-6">
                "TaskAfrik mobile app has completely changed how I earn money. 
                I can complete tasks during my commute and earn extra income effortlessly!"
              </p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mr-3">
                  <span className="text-primary-500 font-bold">SA</span>
                </div>
                <div>
                  <p className="font-semibold">Sarah A.</p>
                  <p className="text-primary-200 text-sm">Lagos, Nigeria</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Download CTA */}
        <Card className="bg-gradient-to-r from-primary-500 to-success-500 border-0">
          <CardContent className="p-8 text-center text-white">
            <h2 className="text-3xl font-bold mb-4">
              Ready to Start Earning More?
            </h2>
            <p className="text-xl text-primary-100 mb-6">
              Download the TaskAfrik mobile app now and unlock your earning potential
            </p>
            <Button
              variant="secondary"
              size="lg"
              onClick={handleDownloadAPK}
              leftIcon={<Download size={20} />}
              className="text-lg px-8 py-4 bg-white text-primary-600 hover:bg-gray-100"
            >
              Download TaskAfrik APK
            </Button>
            <p className="text-primary-200 text-sm mt-4">
              Installation guide included • Safe and secure download
            </p>
          </CardContent>
        </Card>

        {/* Installation Instructions */}
        <div className="mt-12">
          <Card>
            <CardHeader>
              <CardTitle className="text-center">Installation Instructions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-primary-600 font-bold text-lg">1</span>
                  </div>
                  <h3 className="font-semibold mb-2">Download APK</h3>
                  <p className="text-gray-600 text-sm">
                    Click the download button to get the TaskAfrik APK file
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-primary-600 font-bold text-lg">2</span>
                  </div>
                  <h3 className="font-semibold mb-2">Enable Unknown Sources</h3>
                  <p className="text-gray-600 text-sm">
                    Go to Settings → Security → Enable "Unknown Sources"
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-primary-600 font-bold text-lg">3</span>
                  </div>
                  <h3 className="font-semibold mb-2">Install & Enjoy</h3>
                  <p className="text-gray-600 text-sm">
                    Tap the APK file to install and start earning immediately
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default DownloadAppPage;


