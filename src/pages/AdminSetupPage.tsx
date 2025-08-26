import React, { useState } from 'react';
import { Shield, Copy, CheckCircle2, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import toast from 'react-hot-toast';

const AdminSetupPage: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [adminCredentials, setAdminCredentials] = useState<{
    email: string;
    password: string;
  } | null>(null);
  const [setupComplete, setSetupComplete] = useState(false);

  const createAdminUser = async () => {
    setIsLoading(true);
    try {
      // Check if environment variables are available
      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
      const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

      if (!supabaseUrl || !supabaseAnonKey) {
        throw new Error('Supabase configuration is missing. Please check your environment variables.');
      }

      const response = await fetch(`${supabaseUrl}/functions/v1/create-admin`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${supabaseAnonKey}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('Admin creation endpoint not found. Please ensure the edge function is deployed.');
        } else if (response.status >= 500) {
          throw new Error('Server error occurred. Please try again later.');
        } else {
          throw new Error(`Request failed with status ${response.status}`);
        }
      }

      const data = await response.json();

      if (data.success) {
        setAdminCredentials(data.credentials);
        setSetupComplete(true);
        toast.success('Admin user created successfully!');
      } else if (data.message && data.message.includes('already exists')) {
        toast.error('Admin user already exists. Use existing credentials to login.');
        setAdminCredentials({
          email: 'admin@taskafrik.com',
          password: 'Use your existing password'
        });
      } else {
        throw new Error(data.details || data.message || 'Failed to create admin user');
      }
    } catch (error) {
      console.error('Error creating admin user:', error);
      
      let errorMessage = 'Failed to create admin user. ';
      if (error instanceof Error) {
        if (error.message.includes('Failed to fetch')) {
          errorMessage += 'Please check your internet connection and Supabase configuration.';
        } else if (error.message.includes('environment variables')) {
          errorMessage += 'Configuration error. Please check your .env file.';
        } else {
          errorMessage += error.message;
        }
      } else {
        errorMessage += 'Please try again.';
      }
      
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard!');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="text-center">
          <Shield className="mx-auto h-12 w-12 text-primary-500" />
          <h1 className="mt-6 text-3xl font-bold text-gray-900">Admin Setup</h1>
          <p className="mt-2 text-sm text-gray-600">
            Create your admin account to access the dashboard
          </p>
        </div>

        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Create Admin Account</CardTitle>
          </CardHeader>
          <CardContent>
            {!setupComplete ? (
              <div className="space-y-4">
                <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
                  <div className="flex">
                    <AlertCircle className="h-5 w-5 text-blue-400" />
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-blue-800">
                        Admin Account Setup
                      </h3>
                      <div className="mt-2 text-sm text-blue-700">
                        <p>This will create a secure admin account with the following features:</p>
                        <ul className="list-disc list-inside mt-2 space-y-1">
                          <li>Full access to admin dashboard</li>
                          <li>User management capabilities</li>
                          <li>Task and withdrawal management</li>
                          <li>System settings control</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                <Button
                  variant="primary"
                  fullWidth
                  isLoading={isLoading}
                  onClick={createAdminUser}
                  leftIcon={<Shield size={16} />}
                >
                  Create Admin Account
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="bg-green-50 border border-green-200 rounded-md p-4">
                  <div className="flex">
                    <CheckCircle2 className="h-5 w-5 text-green-400" />
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-green-800">
                        Admin Account Created Successfully!
                      </h3>
                      <p className="mt-2 text-sm text-green-700">
                        Your admin credentials have been generated. Please save them securely.
                      </p>
                    </div>
                  </div>
                </div>

                {adminCredentials && (
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Email
                      </label>
                      <div className="flex">
                        <input
                          type="text"
                          value={adminCredentials.email}
                          readOnly
                          className="flex-1 input"
                        />
                        <Button
                          variant="outline"
                          size="sm"
                          className="ml-2"
                          onClick={() => copyToClipboard(adminCredentials.email)}
                          leftIcon={<Copy size={14} />}
                        >
                          Copy
                        </Button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Password
                      </label>
                      <div className="flex">
                        <input
                          type="text"
                          value={adminCredentials.password}
                          readOnly
                          className="flex-1 input font-mono text-sm"
                        />
                        <Button
                          variant="outline"
                          size="sm"
                          className="ml-2"
                          onClick={() => copyToClipboard(adminCredentials.password)}
                          leftIcon={<Copy size={14} />}
                        >
                          Copy
                        </Button>
                      </div>
                    </div>

                    <div className="bg-yellow-50 border border-yellow-200 rounded-md p-3">
                      <p className="text-sm text-yellow-800">
                        <strong>Important:</strong> Save these credentials in a secure location. 
                        You can now use them to login and access the admin dashboard.
                      </p>
                    </div>

                    <Button
                      variant="primary"
                      fullWidth
                      onClick={() => window.location.href = '/login'}
                    >
                      Go to Login Page
                    </Button>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminSetupPage;