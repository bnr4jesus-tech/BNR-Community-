
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="text-center text-sm text-light-text">
          <p>&copy; {new Date().getFullYear()} Revival Ministry. All rights reserved.</p>
          <p className="mt-1">A place of faith, community, and learning.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
