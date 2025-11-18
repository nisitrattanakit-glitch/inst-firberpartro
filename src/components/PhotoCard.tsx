import React, { useState } from 'react';
import { Photo } from '../types';
import { MapPinIcon, EditIcon, DeleteIcon, ClockIcon, CameraIcon } from './icons';

interface PhotoCardProps {
  photo: Photo;
  onDelete: (id: string) => void;
  onEdit: (photo: Photo) => void;
}

const PhotoCard: React.FC<PhotoCardProps> = ({ photo, onDelete, onEdit }) => {
  const [isImageLoaded, setIsImageLoaded] = useState(false);

  const formattedDate = new Date(photo.timestamp).toLocaleDateString('th-TH', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'short',
  });

  const formattedTime = new Date(photo.timestamp).toLocaleTimeString('th-TH', {
    hour: '2-digit',
    minute: '2-digit',
  });

  const handleEdit = () => {
    const newName = prompt("แก้ไขชื่อรูปภาพ:", photo.name);
    if (newName && newName.trim() !== "") {
      onEdit({ ...photo, name: newName.trim() });
    }
  };
  
  const handleDelete = () => {
    if(confirm(`คุณแน่ใจหรือไม่ว่าต้องการลบรูปภาพ "${photo.name}"?`)) {
        onDelete(photo.id);
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300 flex flex-col">
      <div className="relative w-full h-56 bg-gray-200">
        {!isImageLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-200 animate-pulse">
            <CameraIcon className="w-12 h-12 text-gray-400" />
          </div>
        )}
        <img 
          src={photo.imageDataUrl} 
          alt={photo.name} 
          className={`w-full h-56 object-cover transition-opacity duration-500 ${isImageLoaded ? 'opacity-100' : 'opacity-0'}`}
          loading="lazy"
          onLoad={() => setIsImageLoaded(true)}
        />
      </div>
      <div className="p-4 flex-grow flex flex-col">
        <h3 className="font-bold text-lg text-gray-800 truncate mb-2">{photo.name}</h3>
        
        <div className="flex items-center text-sm text-gray-600 mb-2">
            <ClockIcon className="w-4 h-4 mr-2 flex-shrink-0"/>
            <span>{formattedDate}, {formattedTime} น.</span>
        </div>

        <a 
          href={`https://maps.google.com/?q=${photo.latitude},${photo.longitude}`} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="inline-flex items-center text-sm text-blue-600 hover:text-blue-800 transition-colors group mt-auto"
        >
          <MapPinIcon className="w-5 h-5 mr-1 flex-shrink-0" />
          <span className="truncate group-hover:underline">{photo.latitude.toFixed(5)}, {photo.longitude.toFixed(5)} (ดูบนแผนที่)</span>
        </a>
      </div>
      <div className="flex justify-end bg-gray-50 p-2 space-x-2 border-t border-gray-200">
        <button onClick={handleEdit} className="flex items-center px-3 py-1 text-sm font-semibold text-white bg-yellow-500 rounded-md hover:bg-yellow-600 transition-colors">
          <EditIcon className="w-4 h-4 mr-1"/>
          แก้ไข
        </button>
        <button onClick={handleDelete} className="flex items-center px-3 py-1 text-sm font-semibold text-white bg-red-500 rounded-md hover:bg-red-600 transition-colors">
          <DeleteIcon className="w-4 h-4 mr-1"/>
          ลบ
        </button>
      </div>
    </div>
  );
};

export default PhotoCard;
