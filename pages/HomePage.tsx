
import React, { useState, useCallback } from 'react';
import { Page } from '../types';
import { generateDailyDevotion } from '../services/geminiService';
import Card from '../components/Card';
import Spinner from '../components/Spinner';

interface HomePageProps {
  navigate: (page: Page) => void;
}

const HomePage: React.FC<HomePageProps> = ({ navigate }) => {
  const [devotion, setDevotion] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGetDevotion = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setDevotion('');
    try {
      const result = await generateDailyDevotion();
      setDevotion(result);
    } catch (err) {
      setError('Failed to generate devotion. Please try again later.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="space-y-12 pb-12">
      {/* Hero Section */}
      <div className="relative h-96">
        <img src="https://picsum.photos/seed/faith/1200/400" alt="Inspiring landscape" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-center items-center text-center text-white p-4">
          <h1 className="text-4xl md:text-6xl font-serif font-bold tracking-tight">Welcome to Revival Ministry</h1>
          <p className="mt-4 text-lg md:text-xl max-w-2xl">Your spiritual journey, enriched and connected.</p>
        </div>
      </div>

      {/* Quick Links Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            <Card className="p-6" onClick={() => navigate(Page.StudyTools)}>
                <h3 className="text-lg font-semibold">Study Tools</h3>
                <p className="text-light-text mt-2">Access sermons, articles, and guides.</p>
            </Card>
            <Card className="p-6" onClick={() => navigate(Page.Locations)}>
                <h3 className="text-lg font-semibold">Find a Study</h3>
                <p className="text-light-text mt-2">Join a Bible study group near you.</p>
            </Card>
            <Card className="p-6" onClick={() => navigate(Page.Community)}>
                <h3 className="text-lg font-semibold">Community</h3>
                <p className="text-light-text mt-2">Connect with fellow members.</p>
            </Card>
            <Card className="p-6" onClick={() => navigate(Page.Profile)}>
                <h3 className="text-lg font-semibold">Your Space</h3>
                <p className="text-light-text mt-2">Manage your personal study materials.</p>
            </Card>
        </div>
      </div>
      
      {/* Daily Devotion Section */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-serif font-bold text-dark-text">Daily Inspiration</h2>
        <p className="mt-2 text-light-text">Start your day with a moment of reflection powered by AI.</p>
        <div className="mt-6">
            <button
                onClick={handleGetDevotion}
                disabled={isLoading}
                className="bg-primary hover:bg-primary-dark text-white font-bold py-3 px-8 rounded-full transition duration-300 ease-in-out transform hover:scale-105 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center mx-auto"
            >
                {isLoading ? 'Generating...' : "Get Today's Devotion"}
            </button>
        </div>

        <div className="mt-6 min-h-[150px] flex items-center justify-center">
            {isLoading && <Spinner />}
            {error && <p className="text-red-500 bg-red-100 p-4 rounded-lg">{error}</p>}
            {devotion && (
            <Card className="w-full text-left">
                <div className="p-6 bg-blue-50 rounded-lg">
                <p className="text-dark-text font-serif leading-relaxed whitespace-pre-wrap">{devotion}</p>
                </div>
            </Card>
            )}
        </div>
      </div>

    </div>
  );
};

export default HomePage;
