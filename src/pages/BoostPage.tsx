import React, { useState } from 'react';
import { Award, Clock, Gift, Star, Users, Zap } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useAuthStore } from '../stores/authStore';
import { useCurrency } from '../contexts/CurrencyContext';
import toast from 'react-hot-toast';

const BoostPage: React.FC = () => {
  const { user } = useAuthStore();
  const { formatAmountSync } = useCurrency();
  const [activeBoost, setActiveBoost] = useState<string | null>(null);

  if (!user) return null;

  const boosts = [
    {
      id: 'earnings-1.5x',
      title: '1.5x Earnings Boost',
      description: 'Earn 50% more on all completed tasks for 24 hours',
      price: 1000,
      duration: '24 hours',
      icon: <Zap size={24} className="text-warning-500" />
    },
    {
      id: 'earnings-2x',
      title: '2x Earnings Boost',
      description: 'Double your earnings on all completed tasks for 12 hours',
      price: 1500,
      duration: '12 hours',
      icon: <Star size={24} className="text-warning-500" />
    }
  ];

  const challenges = [
    {
      id: 'weekly-10',
      title: 'Complete 10 Tasks',
      progress: 3,
      total: 10,
      reward: 1000,
      timeLeft: '4 days'
    },
    {
      id: 'daily-5',
      title: 'Complete 5 Tasks Today',
      progress: 2,
      total: 5,
      reward: 500,
      timeLeft: '8 hours'
    }
  ];

  const handleActivateBoost = (boostId: string) => {
    setActiveBoost(boostId);
    toast.success('Boost activated successfully!');
  };

  return (
    <div className="pt-16 md:pl-64">
      <div className="pb-4">
        <h1 className="text-2xl font-bold text-gray-900">Growth Accelerator</h1>
        <p className="text-gray-600 mt-1">Boost your earnings and unlock rewards</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {boosts.map((boost) => (
          <Card key={boost.id} className="relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 transform translate-x-16 -translate-y-16">
              <div className="absolute inset-0 bg-warning-500 opacity-10 rotate-45"></div>
            </div>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  {boost.icon}
                  <CardTitle className="ml-2">{boost.title}</CardTitle>
                </div>
                <span className="text-lg font-bold text-primary-500">
                  {formatAmountSync(boost.price)}
                </span>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">{boost.description}</p>
              <div className="flex items-center text-sm text-gray-500 mb-4">
                <Clock size={16} className="mr-1" />
                <span>Duration: {boost.duration}</span>
              </div>
              <Button
                variant={activeBoost === boost.id ? 'success' : 'primary'}
                fullWidth
                leftIcon={<Zap size={16} />}
                onClick={() => handleActivateBoost(boost.id)}
                disabled={activeBoost === boost.id}
              >
                {activeBoost === boost.id ? 'Active' : 'Activate Boost'}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <Card>
          <CardHeader>
            <CardTitle>Referral Program</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-4">
              <Users size={48} className="mx-auto mb-4 text-primary-500" />
              <p className="text-gray-600 mb-4">
                Earn {formatAmountSync(500)} for each friend you invite
              </p>
              <Button variant="primary" fullWidth>
                Invite Friends
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Loyalty Rewards</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-4">
              <Gift size={48} className="mx-auto mb-4 text-success-500" />
              <p className="text-gray-600 mb-4">
                Complete daily tasks to earn loyalty points
              </p>
              <Button variant="success" fullWidth>
                View Rewards
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Leaderboard</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-4">
              <Award size={48} className="mx-auto mb-4 text-warning-500" />
              <p className="text-gray-600 mb-4">
                Compete with others to earn extra rewards
              </p>
              <Button variant="warning" fullWidth>
                View Rankings
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Weekly Challenges</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {challenges.map((challenge) => (
              <div key={challenge.id} className="border-b pb-4 last:border-b-0 last:pb-0">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-medium">{challenge.title}</h3>
                    <div className="flex items-center text-sm text-gray-500 mt-1">
                      <Clock size={14} className="mr-1" />
                      <span>Time left: {challenge.timeLeft}</span>
                    </div>
                  </div>
                  <span className="text-primary-500 font-medium">
                    +{formatAmountSync(challenge.reward)}
                  </span>
                </div>
                <div className="mt-2">
                  <div className="flex justify-between text-sm mb-1">
                    <span>{challenge.progress} / {challenge.total} completed</span>
                    <span>{Math.round((challenge.progress / challenge.total) * 100)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary-500 rounded-full h-2 transition-all duration-300"
                      style={{ width: `${(challenge.progress / challenge.total) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default BoostPage;