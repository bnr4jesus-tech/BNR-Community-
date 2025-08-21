
import React, { useState, useEffect } from 'react';
import { StudyLocation, User } from '../types';
import { LocationIcon } from '../constants';
import Card from '../components/Card';
import Modal from '../components/Modal';

interface LocationsPageProps {
  locations: StudyLocation[];
  currentUser: User | null;
  onAddLocation: (name: string, address: string, schedule: string) => void;
  onUpdateLocation: (location: StudyLocation) => void;
  onDeleteLocation: (locationId: string) => void;
}

const LocationsPage: React.FC<LocationsPageProps> = ({ locations, currentUser, onAddLocation, onUpdateLocation, onDeleteLocation }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingLocation, setEditingLocation] = useState<StudyLocation | null>(null);
  
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [schedule, setSchedule] = useState('');
  
  useEffect(() => {
    if (editingLocation) {
      setName(editingLocation.name);
      setAddress(editingLocation.address);
      setSchedule(editingLocation.schedule);
      setIsModalOpen(true);
    } else {
      setName('');
      setAddress('');
      setSchedule('');
    }
  }, [editingLocation]);
  
  const handleOpenModalForAdd = () => {
    setEditingLocation(null);
    setIsModalOpen(true);
  };
  
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingLocation(null);
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && address && schedule) {
      if(editingLocation) {
        onUpdateLocation({ ...editingLocation, name, address, schedule });
      } else {
        onAddLocation(name, address, schedule);
      }
      handleCloseModal();
    }
  };

  const isAdmin = currentUser?.role === 'admin';
  
  return (
    <>
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="sm:flex sm:justify-between sm:items-center mb-12">
            <div className="text-left mb-4 sm:mb-0">
                <h1 className="text-4xl font-serif font-bold text-dark-text">Study Locations</h1>
                <p className="mt-4 text-lg text-light-text">Find a local or online group to connect and grow with.</p>
            </div>
            {isAdmin && (
              <button
                onClick={handleOpenModalForAdd}
                className="bg-secondary hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition duration-300 transform hover:scale-105"
              >
                Add New Location
              </button>
            )}
        </div>
        <div className="space-y-8">
          {locations.map(location => (
            <Card key={location.id} className="w-full">
              <div className="p-6">
                <div className="md:flex md:items-center md:justify-between">
                    <div className="flex items-center mb-4 md:mb-0">
                      <div className="bg-blue-100 p-4 rounded-full">
                        <LocationIcon className="h-8 w-8 text-primary" />
                      </div>
                      <div className="ml-5">
                        <h2 className="text-xl font-bold text-dark-text">{location.name}</h2>
                        <p className="text-light-text">{location.address}</p>
                      </div>
                    </div>
                    <div className="text-left md:text-right">
                      <p className="font-semibold text-dark-text">{location.schedule}</p>
                      <p className="text-sm text-primary">{location.contact}</p>
                    </div>
                </div>
                {isAdmin && (
                    <div className="mt-4 pt-4 border-t border-gray-200 flex justify-end space-x-2">
                        <button onClick={() => setEditingLocation(location)} className="text-sm font-medium text-blue-600 hover:text-blue-800">Edit</button>
                        <span className="text-gray-300">|</span>
                        <button onClick={() => onDeleteLocation(location.id)} className="text-sm font-medium text-red-600 hover:text-red-800">Delete</button>
                    </div>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
       <Modal isOpen={isModalOpen} onClose={handleCloseModal} title={editingLocation ? "Edit Study Location" : "Add a New Study Location"}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="loc-name" className="block text-sm font-medium text-gray-700">Location Name</label>
            <input type="text" id="loc-name" value={name} onChange={e => setName(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary" required />
          </div>
          <div>
            <label htmlFor="loc-address" className="block text-sm font-medium text-gray-700">Address or Link</label>
            <input type="text" id="loc-address" value={address} onChange={e => setAddress(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary" required />
          </div>
          <div>
            <label htmlFor="loc-schedule" className="block text-sm font-medium text-gray-700">Schedule (e.g., Tuesdays at 7 PM)</label>
            <input type="text" id="loc-schedule" value={schedule} onChange={e => setSchedule(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-primary focus:border-primary" required />
          </div>
          <div className="flex justify-end pt-4">
            <button type="button" onClick={handleCloseModal} className="bg-gray-200 text-gray-700 font-bold py-2 px-4 rounded-lg mr-2 hover:bg-gray-300">Cancel</button>
            <button type="submit" className="bg-primary hover:bg-primary-dark text-white font-bold py-2 px-4 rounded-lg">{editingLocation ? "Save Changes" : "Add Location"}</button>
          </div>
        </form>
      </Modal>
    </>
  );
};

export default LocationsPage;
