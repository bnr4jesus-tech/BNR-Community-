
import React from 'react';
import { Page } from '../types';
import { HomeIcon, ToolsIcon, LocationIcon, CommunityIcon, ProfileIcon } from '../constants';

interface BottomNavBarProps {
  currentPage: Page;
  navigate: (page: Page) => void;
  isAuthenticated: boolean;
}

const NavItem: React.FC<{
  page: Page;
  label: string;
  icon: React.ReactNode;
  currentPage: Page;
  navigate: (page: Page) => void;
}> = ({ page, label, icon, currentPage, navigate }) => {
  const isActive = currentPage === page;
  const colorClass = isActive ? 'text-primary' : 'text-gray-500 hover:text-primary';

  return (
    <button
      onClick={() => navigate(page)}
      className={`flex flex-col items-center justify-center w-full pt-2 pb-1 transition-colors duration-200 ease-in-out ${colorClass}`}
      aria-label={label}
      aria-current={isActive ? 'page' : undefined}
    >
      {icon}
      <span className={`text-xs font-medium mt-1`}>{label}</span>
    </button>
  );
};

const BottomNavBar: React.FC<BottomNavBarProps> = ({ currentPage, navigate, isAuthenticated }) => {
  const navItems = [
    { page: Page.Home, label: 'Home', icon: <HomeIcon className="h-6 w-6" /> },
    { page: Page.StudyTools, label: 'Tools', icon: <ToolsIcon className="h-6 w-6" /> },
    { page: Page.Locations, label: 'Locations', icon: <LocationIcon className="h-6 w-6" /> },
    { page: Page.Community, label: 'Community', icon: <CommunityIcon className="h-6 w-6" /> },
    isAuthenticated
      ? { page: Page.Profile, label: 'Profile', icon: <ProfileIcon className="h-6 w-6" /> }
      : { page: Page.Login, label: 'Sign In', icon: <ProfileIcon className="h-6 w-6" /> },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 bg-white/90 backdrop-blur-md border-t border-gray-200 shadow-[0_-1px_10px_rgba(0,0,0,0.05)] z-40">
      <div className="max-w-7xl mx-auto h-full flex justify-around items-stretch">
        {navItems.map(item => (
          <NavItem key={item.page} {...item} currentPage={currentPage} navigate={navigate} />
        ))}
      </div>
    </nav>
  );
};

export default BottomNavBar;
