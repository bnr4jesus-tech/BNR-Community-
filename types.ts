export enum Page {
  Login = 'Login',
  SignUp = 'Sign Up',
  Home = 'Home',
  StudyTools = 'Study Tools',
  Community = 'Community',
  Locations = 'Locations',
  Profile = 'Profile',
}

export enum FileType {
  Video = 'Video',
  Audio = 'Audio',
  Document = 'Document',
}

export interface StudyTool {
  id: string;
  title: string;
  description: string;
  type: FileType;
  source: string;
  userId?: string;
}

export interface CommunityMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatarUrl: string;
}

export interface StudyLocation {
  id: string;
  name: string;
  address: string;
  schedule: string;
  contact: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'member' | 'admin';
  avatarUrl: string;
}

export interface DiscussionPost {
  id: string;
  authorId: string;
  content: string;
  timestamp: string;
}
