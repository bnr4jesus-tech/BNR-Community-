
import React from 'react';
import { StudyTool, CommunityMember, StudyLocation, FileType, User, DiscussionPost } from './types';

// SVG Icons
export const VideoIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.55a1.5 1.5 0 01.45 2.12l-2.2 3.78A1.5 1.5 0 0116.5 17H4.5A1.5 1.5 0 013 15.5V8.5A1.5 1.5 0 014.5 7H15z" />
  </svg>
);

export const AudioIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
  </svg>
);

export const DocumentIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
);

export const LocationIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

// Nav Icons
export const HomeIcon: React.FC<{ className?: string }> = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>;
export const ToolsIcon: React.FC<{ className?: string }> = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v11.494m-9-5.747h18" /></svg>;
export const CommunityIcon: React.FC<{ className?: string }> = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>;
export const ProfileIcon: React.FC<{ className?: string }> = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;


// Mock Data
export const MOCK_USERS: User[] = [
  { id: 'user-1', name: 'Admin User', email: 'admin@revival.org', role: 'admin', avatarUrl: 'https://picsum.photos/seed/admin/200/200' },
  { id: 'user-2', name: 'Jane Member', email: 'jane@revival.org', role: 'member', avatarUrl: 'https://picsum.photos/seed/member1/200/200' },
  { id: 'user-3', name: 'Michael Chen', email: 'michael@revival.org', role: 'member', avatarUrl: 'https://picsum.photos/seed/youth/200/200' },
  { id: 'mem-1', name: 'Pastor John Doe', email: 'pastor@revival.org', role: 'admin', avatarUrl: 'https://picsum.photos/seed/pastor/200/200'},
];

export const MOCK_POSTS: DiscussionPost[] = [
  { id: 'post-1', authorId: 'user-2', content: "This week's study on the Book of John was so insightful! Chapter 3 really opened my eyes. What were everyone else's takeaways?", timestamp: '2 hours ago' },
  { id: 'post-2', authorId: 'mem-1', content: "Welcome everyone to our new discussion board! Feel free to share your thoughts, questions, and prayer requests here.", timestamp: '1 day ago' },
  { id: 'post-3', authorId: 'user-3', content: "Does anyone have recommendations for a good commentary on Romans? I'm looking for something that's easy to understand.", timestamp: '3 days ago' },
];

export const MOCK_TOOLS: StudyTool[] = [
  {
    id: 'tool-1',
    title: 'Sermon Series: The Book of John',
    description: 'A complete video series walking through the Gospel of John, chapter by chapter.',
    type: FileType.Video,
    source: 'Revival Ministry Archives',
  },
  {
    id: 'tool-2',
    title: 'Worship Sessions: Psalms of Ascent',
    description: 'An audio collection of worship songs inspired by Psalms 120-134.',
    type: FileType.Audio,
    source: 'RM Worship Team',
  },
  {
    id: 'tool-3',
    title: 'Topical Study: Understanding Grace',
    description: 'A detailed PDF guide on the theological concept of grace throughout the Old and New Testaments.',
    type: FileType.Document,
    source: 'Pastor John Doe',
  },
  {
    id: 'tool-4',
    title: 'Podcast: Faith in the Modern World',
    description: 'Listen to discussions on how to apply biblical principles to contemporary challenges.',
    type: FileType.Audio,
    source: 'Revival Radio',
  },
   {
    id: 'tool-5',
    title: 'Video Testimony: A Changed Life',
    description: 'An inspiring video testimony from a community member about the power of faith.',
    type: FileType.Video,
    source: 'Community Submissions',
  },
  {
    id: 'tool-6',
    title: 'Character Study: The Life of David',
    description: 'An in-depth document exploring the triumphs and failures of King David.',
    type: FileType.Document,
    source: 'Dr. Jane Smith',
  },
];

export const MOCK_MEMBERS: CommunityMember[] = [
  {
    id: 'mem-1',
    name: 'Pastor John Doe',
    role: 'Senior Pastor',
    bio: 'Leading the congregation with a passion for teaching and discipleship.',
    avatarUrl: 'https://picsum.photos/seed/pastor/200/200',
  },
  {
    id: 'mem-2',
    name: 'Sarah Lee',
    role: 'Worship Leader',
    bio: 'Fostering an atmosphere of worship through music and song.',
    avatarUrl: 'https://picsum.photos/seed/worship/200/200',
  },
  {
    id: 'mem-3',
    name: 'Michael Chen',
    role: 'Youth Coordinator',
    bio: 'Engaging the next generation with the message of hope and truth.',
    avatarUrl: 'https://picsum.photos/seed/youth/200/200',
  },
   {
    id: 'mem-4',
    name: 'Emily White',
    role: 'Community Outreach',
    bio: 'Connecting the ministry with the local community through service.',
    avatarUrl: 'https://picsum.photos/seed/outreach/200/200',
  },
];

export const MOCK_LOCATIONS: StudyLocation[] = [
  {
    id: 'loc-1',
    name: 'Downtown Community Hall',
    address: '123 Main St, Anytown, USA',
    schedule: 'Tuesdays at 7:00 PM',
    contact: 'contact@revivalministry.org',
  },
  {
    id: 'loc-2',
    name: 'Northside Chapel',
    address: '456 Oak Ave, Anytown, USA',
    schedule: 'Wednesdays at 6:30 PM',
    contact: 'contact@revivalministry.org',
  },
  {
    id: 'loc-3',
    name: 'The River Cafe (Online)',
    address: 'Zoom Meeting ID: 123 456 7890',
    schedule: 'Thursdays at 8:00 PM EST',
    contact: 'online@revivalministry.org',
  },
];


export const BIBLE_BOOKS = [
  // Old Testament
  'Genesis', 'Exodus', 'Leviticus', 'Numbers', 'Deuteronomy', 'Joshua', 'Judges', 'Ruth',
  '1 Samuel', '2 Samuel', '1 Kings', '2 Kings', '1 Chronicles', '2 Chronicles', 'Ezra',
  'Nehemiah', 'Esther', 'Job', 'Psalms', 'Proverbs', 'Ecclesiastes', 'Song of Solomon',
  'Isaiah', 'Jeremiah', 'Lamentations', 'Ezekiel', 'Daniel', 'Hosea', 'Joel', 'Amos',
  'Obadiah', 'Jonah', 'Micah', 'Nahum', 'Habakkuk', 'Zephaniah', 'Haggai', 'Zechariah', 'Malachi',
  // New Testament
  'Matthew', 'Mark', 'Luke', 'John', 'Acts', 'Romans', '1 Corinthians', '2 Corinthians',
  'Galatians', 'Ephesians', 'Philippians', 'Colossians', '1 Thessalonians', '2 Thessalonians',
  '1 Timothy', '2 Timothy', 'Titus', 'Philemon', 'Hebrews', 'James', '1 Peter', '2 Peter',
  '1 John', '2 John', '3 John', 'Jude', 'Revelation'
];
