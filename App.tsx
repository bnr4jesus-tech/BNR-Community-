
import React, { useState, useCallback } from 'react';
import { Page, StudyTool, StudyLocation, FileType, User, DiscussionPost } from './types';
import { MOCK_TOOLS, MOCK_LOCATIONS, MOCK_USERS, MOCK_POSTS } from './constants';
import TopBar from './components/TopBar';
import BottomNavBar from './components/BottomNavBar';
import HomePage from './pages/HomePage';
import StudyToolsPage from './pages/StudyToolsPage';
import CommunityPage from './pages/CommunityPage';
import ProfilePage from './pages/MyUploadsPage';
import LocationsPage from './pages/LocationsPage';
import LoginPage from './pages/LoginPage';
import SignUpPage from './pages/SignUpPage';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Home);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [studyTools, setStudyTools] = useState<StudyTool[]>(MOCK_TOOLS);
  const [studyLocations, setStudyLocations] = useState<StudyLocation[]>(MOCK_LOCATIONS);
  const [discussionPosts, setDiscussionPosts] = useState<DiscussionPost[]>(MOCK_POSTS);

  const handleLogin = (email: string): boolean => {
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (user) {
      setIsAuthenticated(true);
      setCurrentUser(user);
      setCurrentPage(Page.Home);
      window.scrollTo(0, 0);
      return true;
    }
    return false;
  };
  
  const handleSignUp = (name: string, email: string): boolean => {
    const existingUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (existingUser) {
        return false; // User already exists
    }
    const newUser: User = {
        id: `user-${Date.now()}`,
        name,
        email,
        role: 'member',
        avatarUrl: `https://picsum.photos/seed/${name.split(' ')[0] || 'new'}/200/200`,
    };
    setUsers(prev => [newUser, ...prev]);
    setIsAuthenticated(true);
    setCurrentUser(newUser);
    setCurrentPage(Page.Home);
    window.scrollTo(0, 0);
    return true;
  };

  const handleLogout = useCallback(() => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    setCurrentPage(Page.Login);
  }, []);

  const navigate = useCallback((page: Page) => {
    if (!isAuthenticated && page === Page.Profile) {
      setCurrentPage(Page.Login);
    } else {
      setCurrentPage(page);
    }
    window.scrollTo(0, 0);
  }, [isAuthenticated]);

  const addUploadedTool = (title: string, description: string, fileType: FileType, fileName: string) => {
    if (!currentUser) return;
    const newTool: StudyTool = {
      id: `my-${Date.now()}`,
      title,
      description,
      type: fileType,
      source: `Uploaded by ${currentUser.name}`,
      userId: currentUser.id,
    };
    setStudyTools(prev => [newTool, ...prev]);
  };

  const addStudyLocation = (name: string, address: string, schedule: string) => {
    const newLocation: StudyLocation = {
      id: `loc-${Date.now()}`,
      name,
      address,
      schedule,
      contact: 'ministry.office@revival.org',
    };
    setStudyLocations(prev => [newLocation, ...prev]);
  };

  const updateStudyLocation = (updatedLocation: StudyLocation) => {
    setStudyLocations(prev => prev.map(loc => loc.id === updatedLocation.id ? updatedLocation : loc));
  };
  
  const deleteStudyLocation = (locationId: string) => {
    setStudyLocations(prev => prev.filter(loc => loc.id !== locationId));
  };

  const addDiscussionPost = (content: string) => {
    if (!currentUser) return;
    const newPost: DiscussionPost = {
      id: `post-${Date.now()}`,
      authorId: currentUser.id,
      content,
      timestamp: 'Just now',
    };
    setDiscussionPosts(prev => [newPost, ...prev]);
  };

  const renderPage = () => {
    const userUploads = studyTools.filter(tool => tool.userId === currentUser?.id);

    switch (currentPage) {
      case Page.StudyTools:
        return <StudyToolsPage tools={studyTools} currentUser={currentUser} navigate={navigate} />;
      case Page.Community:
        return <CommunityPage posts={discussionPosts} users={users} currentUser={currentUser} onAddPost={addDiscussionPost} navigate={navigate} />;
      case Page.Profile:
        if (!currentUser) return <LoginPage onLogin={handleLogin} navigate={navigate} />;
        return <ProfilePage user={currentUser} uploads={userUploads} onAddTool={addUploadedTool} onLogout={handleLogout} />;
      case Page.Locations:
        return <LocationsPage locations={studyLocations} currentUser={currentUser} onAddLocation={addStudyLocation} onUpdateLocation={updateStudyLocation} onDeleteLocation={deleteStudyLocation} />;
      case Page.Login:
        return <LoginPage onLogin={handleLogin} navigate={navigate} />;
      case Page.SignUp:
        return <SignUpPage onSignUp={handleSignUp} navigate={navigate} />;
      case Page.Home:
      default:
        return <HomePage navigate={navigate} />;
    }
  };

  return (
    <div className="bg-light-bg min-h-screen flex flex-col font-sans text-dark-text">
      <TopBar currentPage={currentPage} />
      <main className="flex-grow pb-20"> {/* Padding for BottomNavBar */}
        {renderPage()}
      </main>
      { currentPage !== Page.Login && currentPage !== Page.SignUp &&
        <BottomNavBar currentPage={currentPage} navigate={navigate} isAuthenticated={isAuthenticated} />
      }
    </div>
  );
};

export default App;
