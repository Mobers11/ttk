import React, { useState } from 'react';
import { CheckCircle2, Play, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { useCurrency } from '../contexts/CurrencyContext';
import toast from 'react-hot-toast';

const OnboardingPage: React.FC = () => {
  const navigate = useNavigate();
  const { formatAmountSync } = useCurrency();
  const [videoWatched, setVideoWatched] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<{ [key: string]: string }>({});
  const [showQuiz, setShowQuiz] = useState(false);

  const handleVideoComplete = () => {
    setVideoWatched(true);
    setShowQuiz(true);
    toast.success('Video watched! Please complete the quiz to continue.');
  };

  const handleQuizSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const correctAnswers = {
      question1: 'tasks',
      question2: 'verify'
    };
    
    const isCorrect = quizAnswers.question1 === correctAnswers.question1 && 
                     quizAnswers.question2 === correctAnswers.question2;
    
    if (isCorrect) {
      toast.success('Onboarding completed! Enjoy TaskAfrik.');
      navigate('/');
    } else {
      toast.error('Please check your answers and try again.');
    }
  };

  const handleAnswerChange = (question: string, answer: string) => {
    setQuizAnswers(prev => ({
      ...prev,
      [question]: answer
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-2xl">
        <div className="text-center">
          <h1 className="text-primary-500 text-3xl font-bold mb-2">Task<span className="text-success-500">Afrik</span></h1>
          <h2 className="text-2xl font-bold text-gray-900">Welcome to TaskAfrik!</h2>
          <p className="mt-2 text-gray-600">
            Complete this onboarding task to earn {formatAmountSync(10000)} and understand how our platform works.
          </p>
        </div>

        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Watch Tutorial Video</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="aspect-video bg-gray-100 rounded-lg mb-4 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-primary-500 flex items-center justify-center mx-auto mb-4 cursor-pointer">
                  <Play size={30} className="text-white" />
                </div>
                <p className="text-gray-600">TaskAfrik Tutorial Video</p>
              </div>
            </div>
            
            <Button
              variant="primary"
              fullWidth
              leftIcon={<CheckCircle2 size={16} />}
              onClick={handleVideoComplete}
              disabled={videoWatched}
            >
              {videoWatched ? 'Video Completed' : 'Mark as Watched'}
            </Button>
          </CardContent>
        </Card>

        {showQuiz && (
          <Card className="mt-6 animate-fade-in animate-slide-up">
            <CardHeader>
              <CardTitle>Quick Knowledge Check</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleQuizSubmit}>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      1. What do you earn money for completing on TaskAfrik?
                    </label>
                    <div className="space-y-2">
                      <div className="flex items-center">
                        <input
                          id="question1-tasks"
                          name="question1"
                          type="radio"
                          value="tasks"
                          checked={quizAnswers.question1 === 'tasks'}
                          onChange={() => handleAnswerChange('question1', 'tasks')}
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                        />
                        <label htmlFor="question1-tasks" className="ml-3 block text-sm text-gray-700">
                          Tasks and microjobs
                        </label>
                      </div>
                      <div className="flex items-center">
                        <input
                          id="question1-games"
                          name="question1"
                          type="radio"
                          value="games"
                          checked={quizAnswers.question1 === 'games'}
                          onChange={() => handleAnswerChange('question1', 'games')}
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                        />
                        <label htmlFor="question1-games" className="ml-3 block text-sm text-gray-700">
                          Only playing games
                        </label>
                      </div>
                      <div className="flex items-center">
                        <input
                          id="question1-watching"
                          name="question1"
                          type="radio"
                          value="watching"
                          checked={quizAnswers.question1 === 'watching'}
                          onChange={() => handleAnswerChange('question1', 'watching')}
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                        />
                        <label htmlFor="question1-watching" className="ml-3 block text-sm text-gray-700">
                          Just watching videos
                        </label>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      2. Before you can access tasks, what must you do?
                    </label>
                    <div className="space-y-2">
                      <div className="flex items-center">
                        <input
                          id="question2-verify"
                          name="question2"
                          type="radio"
                          value="verify"
                          checked={quizAnswers.question2 === 'verify'}
                          onChange={() => handleAnswerChange('question2', 'verify')}
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                        />
                        <label htmlFor="question2-verify" className="ml-3 block text-sm text-gray-700">
                          Make a payment and verify you're not a bot
                        </label>
                      </div>
                      <div className="flex items-center">
                        <input
                          id="question2-invite"
                          name="question2"
                          type="radio"
                          value="invite"
                          checked={quizAnswers.question2 === 'invite'}
                          onChange={() => handleAnswerChange('question2', 'invite')}
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                        />
                        <label htmlFor="question2-invite" className="ml-3 block text-sm text-gray-700">
                          Invite 5 friends to join
                        </label>
                      </div>
                      <div className="flex items-center">
                        <input
                          id="question2-nothing"
                          name="question2"
                          type="radio"
                          value="nothing"
                          checked={quizAnswers.question2 === 'nothing'}
                          onChange={() => handleAnswerChange('question2', 'nothing')}
                          className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300"
                        />
                        <label htmlFor="question2-nothing" className="ml-3 block text-sm text-gray-700">
                          Nothing, tasks are accessible immediately
                        </label>
                      </div>
                    </div>
                  </div>
                  
                  <Button
                    type="submit"
                    variant="primary"
                    fullWidth
                    rightIcon={<ArrowRight size={16} />}
                    disabled={!quizAnswers.question1 || !quizAnswers.question2}
                  >
                    Complete Onboarding
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default OnboardingPage;