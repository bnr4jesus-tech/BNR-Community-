
import React, { useState } from 'react';
import { DiscussionPost, User, Page } from '../types';
import Card from '../components/Card';

interface CommunityPageProps {
  posts: DiscussionPost[];
  users: User[];
  currentUser: User | null;
  onAddPost: (content: string) => void;
  navigate: (page: Page) => void;
}

const CommunityPage: React.FC<CommunityPageProps> = ({ posts, users, currentUser, onAddPost, navigate }) => {
  const [newPostContent, setNewPostContent] = useState('');

  const getUserById = (id: string) => users.find(user => user.id === id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPostContent.trim()) {
      onAddPost(newPostContent.trim());
      setNewPostContent('');
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="space-y-8">
        {/* Conditional New Post Form */}
        {currentUser ? (
          <Card>
            <form onSubmit={handleSubmit} className="p-4">
              <div className="flex items-start space-x-4">
                <img
                  className="w-10 h-10 rounded-full"
                  src={currentUser.avatarUrl}
                  alt={currentUser.name}
                />
                <div className="min-w-0 flex-1">
                  <textarea
                    rows={3}
                    value={newPostContent}
                    onChange={e => setNewPostContent(e.target.value)}
                    className="block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                    placeholder="Share your thoughts or a prayer request..."
                  />
                  <div className="mt-3 flex items-center justify-end">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
                    >
                      Post
                    </button>
                  </div>
                </div>
              </div>
            </form>
          </Card>
        ) : (
           <Card>
            <div className="p-6 text-center">
              <h3 className="text-lg font-semibold text-dark-text">Join the Conversation</h3>
              <p className="mt-2 text-light-text">
                Become a member to share your thoughts, ask questions, and connect with the community.
              </p>
              <div className="mt-4">
                <button
                  onClick={() => navigate(Page.Login)}
                  className="bg-primary hover:bg-primary-dark text-white font-bold py-2 px-6 rounded-lg transition duration-300"
                >
                  Sign In or Sign Up
                </button>
              </div>
            </div>
          </Card>
        )}
        
        {/* Posts Feed */}
        <div className="space-y-6">
          {posts.map(post => {
            const author = getUserById(post.authorId);
            return (
              <Card key={post.id}>
                <div className="p-5">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <img
                        className="inline-block h-10 w-10 rounded-full"
                        src={author?.avatarUrl}
                        alt={author?.name}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-dark-text">
                        {author?.name}
                      </p>
                      <p className="text-sm text-light-text">
                        <time dateTime={post.timestamp}>{post.timestamp}</time>
                      </p>
                    </div>
                  </div>
                  <div className="mt-4">
                    <p className="text-base text-gray-700 whitespace-pre-wrap">{post.content}</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CommunityPage;
