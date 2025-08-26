import React from 'react';
import { Shield, Lock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';
import TACActivationCard from '../tac/TACActivationCard';
import { useTAC } from '../../hooks/useTAC';

interface TACGuardProps {
  children: React.ReactNode;
  feature?: string;
}

const TACGuard: React.FC<TACGuardProps> = ({ children, feature = 'tasks' }) => {
  const { hasValidTAC, isLoading } = useTAC();

  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-6 text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500 mx-auto"></div>
          <p className="text-gray-500 mt-2">Checking activation status...</p>
        </CardContent>
      </Card>
    );
  }

  if (!hasValidTAC) {
    return (
      <div className="space-y-6">
        <Card className="border-warning-200 bg-warning-50">
          <CardHeader>
            <CardTitle className="flex items-center text-warning-700">
              <Lock className="h-5 w-5 mr-2" />
              {feature === 'tasks' ? 'Tasks Locked' : 'Feature Locked'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-start">
              <Shield className="h-5 w-5 text-warning-500 mt-0.5 mr-2" />
              <div className="text-warning-700">
                <p className="font-medium">Account Activation Required</p>
                <p className="text-sm mt-1">
                  {feature === 'tasks' 
                    ? 'You need to activate your account with a TAC (TaskAfrik Activation Code) to access and complete tasks.'
                    : `You need to activate your account to access ${feature}.`
                  }
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <TACActivationCard />
      </div>
    );
  }

  return <>{children}</>;
};

export default TACGuard;