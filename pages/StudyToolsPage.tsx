
import React, { useState, useCallback } from 'react';
import { StudyTool, FileType, User, Page } from '../types';
import { VideoIcon, AudioIcon, DocumentIcon, BIBLE_BOOKS } from '../constants';
import Card from '../components/Card';
import Spinner from '../components/Spinner';
import { fetchChapterText } from '../services/bibleService';
import { generateCommentary } from '../services/geminiService';


interface StudyToolsPageProps {
  tools: StudyTool[];
  currentUser: User | null;
  navigate: (page: Page) => void;
}

const ToolIcon: React.FC<{ type: FileType }> = ({ type }) => {
  const iconProps = { className: "h-8 w-8 text-primary" };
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

const StudyToolsPage: React.FC<StudyToolsPageProps> = ({ tools, currentUser, navigate }) => {
  const [selectedBook, setSelectedBook] = useState('John');
  const [selectedChapter, setSelectedChapter] = useState('3');
  const [passage, setPassage] = useState<{ text: string, reference: string } | null>(null);
  const [commentary, setCommentary] = useState<string>('');
  const [isLoadingPassage, setIsLoadingPassage] = useState(false);
  const [isLoadingCommentary, setIsLoadingCommentary] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFetchPassage = useCallback(async () => {
    if (!selectedBook || !selectedChapter) return;
    
    setIsLoadingPassage(true);
    setIsLoadingCommentary(false);
    setPassage(null);
    setCommentary('');
    setError(null);
    
    try {
      const chapterNum = parseInt(selectedChapter, 10);
      if (isNaN(chapterNum) || chapterNum <= 0) {
        throw new Error("Please enter a valid chapter number.");
      }
      const data = await fetchChapterText(selectedBook, chapterNum);
      setPassage({ text: data.text, reference: data.reference });
    } catch (err: any) {
      setError(err.message || 'Failed to fetch passage.');
    } finally {
      setIsLoadingPassage(false);
    }
  }, [selectedBook, selectedChapter]);
  
  const handleGenerateCommentary = useCallback(async () => {
    if (!passage) return;
    
    setIsLoadingCommentary(true);
    setCommentary('');
    setError(null);
    
    try {
        const result = await generateCommentary(passage.text, passage.reference);
        setCommentary(result);
    } catch (err: any) {
        setError(err.message || 'Failed to generate commentary.');
    } finally {
        setIsLoadingCommentary(false);
    }
  }, [passage]);


  return (
    <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 space-y-16">
      {/* Page Header */}
      <div className="text-center">
        <h1 className="text-4xl font-serif font-bold text-dark-text">Bible Study Tools</h1>
        <p className="mt-4 text-lg text-light-text">Deepen your understanding with our integrated Bible and AI-powered commentary.</p>
         {currentUser && (
            <div className="mt-6">
                 <button
                    onClick={() => navigate(Page.Profile)}
                    className="bg-secondary hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition duration-300 transform hover:scale-105"
                >
                    Upload Your Own Study Tool
                </button>
            </div>
        )}
      </div>

      {/* Bible Reader and Commentary Section */}
      <Card className="p-4 sm:p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Bible Reader */}
            <div className="space-y-4">
                <h2 className="text-2xl font-bold font-serif text-dark-text">Bible Reader</h2>
                <div className="flex flex-col sm:flex-row gap-4">
                    <div className="flex-1">
                        <label htmlFor="book" className="block text-sm font-medium text-gray-700">Book</label>
                        <select id="book" value={selectedBook} onChange={e => setSelectedBook(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary">
                            {BIBLE_BOOKS.map(book => <option key={book} value={book}>{book}</option>)}
                        </select>
                    </div>
                    <div className="flex-1">
                        <label htmlFor="chapter" className="block text-sm font-medium text-gray-700">Chapter</label>
                        <input type="number" id="chapter" value={selectedChapter} onChange={e => setSelectedChapter(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary" />
                    </div>
                </div>
                <button onClick={handleFetchPassage} disabled={isLoadingPassage} className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-2 px-4 rounded-lg transition duration-300 disabled:bg-gray-400">
                    {isLoadingPassage ? 'Loading...' : 'Load Passage'}
                </button>
                <div className="mt-4 bg-gray-50 p-4 rounded-lg h-96 overflow-y-auto border">
                    {isLoadingPassage && <div className="flex justify-center items-center h-full"><Spinner /></div>}
                    {!isLoadingPassage && passage && (
                        <div>
                            <h3 className="text-xl font-bold text-dark-text mb-4">{passage.reference}</h3>
                            <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{passage.text}</p>
                        </div>
                    )}
                     {!isLoadingPassage && !passage && <p className="text-light-text text-center mt-8">Select a book and chapter to begin reading.</p>}
                </div>
            </div>

            {/* Commentary */}
            <div className="space-y-4">
                 <h2 className="text-2xl font-bold font-serif text-dark-text">AI Commentary</h2>
                 <button onClick={handleGenerateCommentary} disabled={!passage || isLoadingCommentary} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition duration-300 disabled:bg-gray-400">
                    {isLoadingCommentary ? 'Generating...' : 'Get Commentary'}
                 </button>
                  {error && <p className="text-red-500 bg-red-100 p-3 rounded-lg text-sm">{error}</p>}
                 <div className="mt-4 bg-blue-50 p-4 rounded-lg h-96 overflow-y-auto border border-blue-200">
                     {isLoadingCommentary && <div className="flex justify-center items-center h-full"><Spinner /></div>}
                     {!isLoadingCommentary && commentary && (
                        <p className="text-dark-text font-serif leading-relaxed whitespace-pre-wrap">{commentary}</p>
                     )}
                     {!isLoadingCommentary && !commentary && <p className="text-blue-800/60 text-center mt-8">Load a passage and click "Get Commentary" for AI-powered insights.</p>}
                 </div>
            </div>
        </div>
      </Card>
      
      {/* Community Resources */}
       <div>
         <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-bold text-dark-text">Community Resources</h2>
            <p className="mt-2 text-lg text-light-text">A curated library of resources from our community.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tools.map(tool => (
            <Card key={tool.id} className="flex flex-col">
                <div className="p-6 flex-grow">
                <div className="flex items-center mb-4">
                    <div className="bg-blue-100 p-3 rounded-full">
                    <ToolIcon type={tool.type} />
                    </div>
                    <span className="ml-4 text-sm font-semibold text-primary-dark bg-blue-100 px-2 py-1 rounded-full">{tool.type}</span>
                </div>
                <h2 className="text-xl font-bold text-dark-text mb-2">{tool.title}</h2>
                <p className="text-light-text text-base flex-grow">{tool.description}</p>
                </div>
                <div className="bg-gray-50 px-6 py-4 border-t">
                    <p className="text-xs text-gray-500">Source: {tool.source}</p>
                </div>
            </Card>
            ))}
        </div>
      </div>
    </div>
  );
};

export default StudyToolsPage;
