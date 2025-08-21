import React, { useState } from 'react';
import { StudyTool, FileType, User } from '../types';
import { VideoIcon, AudioIcon, DocumentIcon } from '../constants';
import Card from '../components/Card';
import Modal from '../components/Modal';

interface ProfilePageProps {
  user: User;
  uploads: StudyTool[];
  onAddTool: (title: string, description: string, fileType: FileType, fileName: string) => void;
  onLogout: () => void;
}

const ToolIcon: React.FC<{ type: FileType }> = ({ type }) => {
  const iconProps = { className: "h-8 w-8 text-secondary" };
  switch (type) {
    case FileType.Video:
      return <VideoIcon {...iconProps} />;
    case FileType.Audio:
      return <AudioIcon {...iconProps} />;
    case FileType.Document:
      return <DocumentIcon {...iconProps} />;
    default:
      return null;
  }
};


const ProfilePage: React.FC<ProfilePageProps> = ({ user, uploads, onAddTool, onLogout }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [fileType, setFileType] = useState<FileType>(FileType.Document);
  const [file, setFile] = useState<File | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title && description && file) {
      onAddTool(title, description, fileType, file.name);
      setTitle('');
      setDescription('');
      setFileType(FileType.Document);
      setFile(null);
      setIsModalOpen(false);
    }
  };

  return (
    <>
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        {/* User Profile Header */}
        <div className="flex flex-col items-center text-center mb-12">
            <img src={user.avatarUrl} alt={user.name} className="w-24 h-24 rounded-full shadow-lg mb-4" />
            <h1 className="text-3xl font-bold text-dark-text">{user.name}</h1>
            <p className="text-light-text">{user.email}</p>
            <span className="mt-2 text-xs font-semibold uppercase tracking-wider bg-blue-100 text-primary-dark px-2 py-1 rounded-full">{user.role}</span>
             <button
                onClick={onLogout}
                className="mt-4 text-sm text-gray-500 hover:text-primary"
            >
                Sign Out
            </button>
        </div>
        
        {/* Uploads Section */}
        <div className="flex justify-between items-center mb-8">
          <div className="text-left">
            <h2 className="text-2xl font-serif font-bold text-dark-text">My Uploaded Tools</h2>
            <p className="mt-1 text-md text-light-text">Your personal collection of resources.</p>
          </div>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-secondary hover:bg-green-600 text-white font-bold py-2 px-4 rounded-lg transition duration-300 transform hover:scale-105 shadow-sm"
          >
            Upload New
          </button>
        </div>

        {uploads.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {uploads.map(tool => (
              <Card key={tool.id} className="flex flex-col">
                <div className="p-6 flex-grow">
                   <div className="flex items-center mb-4">
                        <div className="bg-green-100 p-3 rounded-full">
                          <ToolIcon type={tool.type} />
                        </div>
                        <span className="ml-4 text-sm font-semibold text-green-800 bg-green-100 px-2 py-1 rounded-full">{tool.type}</span>
                    </div>
                  <h2 className="text-xl font-bold text-dark-text mb-2">{tool.title}</h2>
                  <p className="text-light-text text-base">{tool.description}</p>
                </div>
                 <div className="bg-gray-50 px-6 py-4 border-t">
                    <p className="text-xs text-gray-500">Source: {tool.source}</p>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 border-2 border-dashed border-gray-300 rounded-lg">
            <h3 className="text-xl font-semibold text-dark-text">No tools uploaded yet.</h3>
            <p className="mt-2 text-light-text">Click "Upload New" to add your first resource.</p>
          </div>
        )}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Upload a New Study Tool">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="title" className="block text-sm font-medium text-gray-700">Title</label>
            <input type="text" id="title" value={title} onChange={e => setTitle(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary" required />
          </div>
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
            <textarea id="description" value={description} onChange={e => setDescription(e.target.value)} rows={3} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary" required></textarea>
          </div>
          <div>
            <label htmlFor="fileType" className="block text-sm font-medium text-gray-700">File Type</label>
            <select id="fileType" value={fileType} onChange={e => setFileType(e.target.value as FileType)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary">
              <option>{FileType.Document}</option>
              <option>{FileType.Audio}</option>
              <option>{FileType.Video}</option>
            </select>
          </div>
          <div>
            <label htmlFor="file" className="block text-sm font-medium text-gray-700">File</label>
            <div className="mt-1 flex flex-col sm:flex-row gap-2">
                 <input type="file" id="file" onChange={e => setFile(e.target.files ? e.target.files[0] : null)} className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-primary hover:file:bg-blue-100" required />
            </div>
            <div className="mt-2 flex items-center justify-center gap-4 text-sm text-gray-500">
                <button type="button" className="font-medium text-primary hover:text-primary-dark">Record Video</button>
                 <span className="text-gray-300">|</span>
                <button type="button" className="font-medium text-primary hover:text-primary-dark">Record Audio</button>
            </div>
          </div>
          <div className="flex justify-end pt-4">
            <button type="button" onClick={() => setIsModalOpen(false)} className="bg-gray-200 text-gray-700 font-bold py-2 px-4 rounded-lg mr-2 hover:bg-gray-300">Cancel</button>
            <button type="submit" className="bg-primary hover:bg-primary-dark text-white font-bold py-2 px-4 rounded-lg">Add Tool</button>
          </div>
        </form>
      </Modal>
    </>
  );
};

export default ProfilePage;
