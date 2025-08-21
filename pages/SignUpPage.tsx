
import React, { useState } from 'react';
import { Page } from '../types';

interface SignUpPageProps {
  onSignUp: (name: string, email: string) => boolean;
  navigate: (page: Page) => void;
}

const SignUpPage: React.FC<SignUpPageProps> = ({ onSignUp, navigate }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim() || !email.trim()) {
        setError('Name and email are required.');
        return;
    }
    const success = onSignUp(name, email);
    if (!success) {
      setError('An account with this email already exists.');
    }
  };

  return (
    <div className="min-h-screen bg-light-bg flex flex-col justify-center items-center p-4">
      <div className="max-w-md w-full mx-auto">
        <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-primary-dark font-serif">Create an Account</h1>
            <p className="text-light-text mt-2">Join our community to get started.</p>
        </div>
        <div className="bg-white p-8 rounded-xl shadow-md space-y-6">
            <form onSubmit={handleSubmit} className="space-y-6">
                 <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                        Full Name
                    </label>
                    <div className="mt-1">
                        <input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                        placeholder="Jane Doe"
                        />
                    </div>
                </div>
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                        Email Address
                    </label>
                    <div className="mt-1">
                        <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                        placeholder="jane@example.com"
                        />
                    </div>
                </div>

                {error && <p className="text-xs text-red-600">{error}</p>}
                
                <div>
                    <button
                        type="submit"
                        className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
                    >
                        Sign Up
                    </button>
                </div>
            </form>
            <div className="text-center text-sm pt-4 border-t border-gray-200">
                <p className="text-gray-600">
                    Already have an account?{' '}
                    <button
                        onClick={() => navigate(Page.Login)}
                        className="font-medium text-primary hover:text-primary-dark focus:outline-none focus:underline"
                    >
                        Sign in
                    </button>
                </p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;
