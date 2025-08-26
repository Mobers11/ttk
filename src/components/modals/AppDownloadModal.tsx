import React, { useState, useEffect } from 'react';
import { X, Smartphone, Download, Star, CheckCircle2 } from 'lucide-react';
import { Button } from '../ui/Button';
import { useNavigate } from 'react-router-dom';

interface AppDownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AppDownloadModal: React.FC<AppDownloadModalProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
    }
  }, [isOpen]);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(onClose, 300); // Wait for animation to complete
  };

  const handleDownloadPage = () => {
    navigate('/download-app');
    handleClose();
  };

  const handleDirectDownload = () => {
    const link = document.createElement('a');
    link.href = '/app-release';
    link.download = 'TaskAfrik.apk';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    handleClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-black transition-opacity duration-300 ${
          isVisible ? 'bg-opacity-50' : 'bg-opacity-0'
        }`}
        onClick={handleClose}
      />
      
      {/* Modal Container */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div 
          className={`relative transform overflow-hidden rounded-2xl bg-white shadow-xl transition-all duration-300 w-full max-w-md ${
            isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
          }`}
        >
          {/* Close Button */}
          <button
            onClick={handleClose}
            className="absolute right-4 top-4 text-gray-400 hover:text-gray-500 focus:outline-none z-10"
          >
            <X size={24} />
          </button>

          {/* Modal Content */}
          <div className="bg-gradient-to-br from-primary-500 to-success-500 px-6 pt-8 pb-6 text-white">
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="relative">
                  <div className="w-16 h-16 bg-white bg-opacity-20 rounded-2xl flex items-center justify-center">
                    <Smartphone className="h-8 w-8 text-white" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-6 h-6 bg-warning-500 rounded-full flex items-center justify-center">
                    <Download className="h-3 w-3 text-white" />
                  </div>
                </div>
              </div>
              
              <h2 className="text-2xl font-bold mb-2">
                🎉 Welcome to TaskAfrik!
              </h2>
              <p className="text-primary-100 mb-4">
                Get our mobile app for the best earning experience
              </p>
              
              <div className="flex items-center justify-center mb-4">
                <Star className="h-4 w-4 text-warning-300 mr-1" />
                <span className="text-sm font-medium">4.8/5 • 50,000+ downloads</span>
              </div>
            </div>
          </div>

          <div className="px-6 py-6">
            <div className="space-y-3 mb-6">
              <div className="flex items-center">
                <CheckCircle2 className="h-5 w-5 text-success-500 mr-3" />
                <span className="text-gray-700 text-sm">Complete tasks 3x faster</span>
              </div>
              <div className="flex items-center">
                <CheckCircle2 className="h-5 w-5 text-success-500 mr-3" />
                <span className="text-gray-700 text-sm">Instant push notifications</span>
              </div>
              <div className="flex items-center">
                <CheckCircle2 className="h-5 w-5 text-success-500 mr-3" />
                <span className="text-gray-700 text-sm">Exclusive mobile bonuses</span>
              </div>
              <div className="flex items-center">
                <CheckCircle2 className="h-5 w-5 text-success-500 mr-3" />
                <span className="text-gray-700 text-sm">Work offline & sync later</span>
              </div>
            </div>

            <div className="space-y-3">
              <Button
                variant="primary"
                fullWidth
                onClick={handleDirectDownload}
                leftIcon={<Download size={16} />}
                className="text-base py-3"
              >
                Download APK Now
              </Button>
              
              <Button
                variant="outline"
                fullWidth
                onClick={handleDownloadPage}
                className="text-base py-3"
              >
                Learn More
              </Button>
              
              <button
                onClick={handleClose}
                className="w-full text-center text-gray-500 text-sm hover:text-gray-700 py-2"
              >
                Maybe later
              </button>
            </div>

            <div className="mt-4 text-center">
              <p className="text-xs text-gray-500">
                Free • 15MB • Android 5.0+ • Safe & Secure
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppDownloadModal;