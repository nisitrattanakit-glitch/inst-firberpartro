
import React, { useState, useEffect, useRef } from 'react';
import { Photo } from './types';
import Header from './components/Header';
import PhotoCard from './components/PhotoCard';
import CaptureModal from './components/CaptureModal';
import { CameraIcon, LoadingSpinner } from './components/icons';

const App: React.FC = () => {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newImageDataUrl, setNewImageDataUrl] = useState<string | null>(null);
  const [newImageCoords, setNewImageCoords] = useState<GeolocationCoordinates | null>(null);
  const [isCapturing, setIsCapturing] = useState(false);
  const [isLocating, setIsLocating] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      const storedPhotos = localStorage.getItem('patrolPhotos');
      if (storedPhotos) {
        setPhotos(JSON.parse(storedPhotos));
      }
    } catch (error) {
      console.error("Failed to load photos from localStorage", error);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('patrolPhotos', JSON.stringify(photos));
    } catch (error) {
      console.error("Failed to save photos to localStorage", error);
    }
  }, [photos]);

  const handleTakePhotoClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setIsCapturing(true);
      setIsLocating(true);

      const reader = new FileReader();
      reader.onload = (e) => {
        setNewImageDataUrl(e.target?.result as string);
        openModalWithLocation();
      };
      reader.readAsDataURL(file);
    }
  };

  const openModalWithLocation = () => {
    if (!("geolocation" in navigator)) {
      alert("เบราว์เซอร์ของคุณไม่รองรับ Geolocation");
      setIsLocating(false);
      setIsCapturing(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setNewImageCoords(position.coords);
        setIsLocating(false);
        setIsModalOpen(true);
      },
      (error) => {
        console.error("Geolocation error:", error);
        alert(`เกิดข้อผิดพลาดในการระบุตำแหน่ง: ${error.message}`);
        setNewImageCoords(null);
        setIsLocating(false);
        setIsModalOpen(true); // Open modal anyway to let user decide
      },
      { enableHighAccuracy: true, timeout: 20000, maximumAge: 1000 }
    );
  };
  
  const handleSavePhoto = (name: string) => {
    if (!newImageDataUrl || !newImageCoords) {
        alert("ข้อมูลรูปภาพหรือพิกัดไม่สมบูรณ์");
        return;
    }
    const newPhoto: Photo = {
      id: crypto.randomUUID(),
      name,
      imageDataUrl: newImageDataUrl,
      latitude: newImageCoords.latitude,
      longitude: newImageCoords.longitude,
      timestamp: Date.now(),
    };
    setPhotos(prevPhotos => [newPhoto, ...prevPhotos]);
    closeModal();
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setNewImageDataUrl(null);
    setNewImageCoords(null);
    setIsCapturing(false);
    setIsLocating(false);
    // Reset file input value
    if (fileInputRef.current) {
        fileInputRef.current.value = "";
    }
  };

  const handleDeletePhoto = (id: string) => {
    setPhotos(photos.filter(photo => photo.id !== id));
  };
  
  const handleEditPhoto = (updatedPhoto: Photo) => {
    setPhotos(photos.map(p => p.id === updatedPhoto.id ? updatedPhoto : p));
  }

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <Header />
      <main className="max-w-4xl mx-auto p-4 pb-24">
        {photos.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {photos.map(photo => (
              <PhotoCard key={photo.id} photo={photo} onDelete={handleDeletePhoto} onEdit={handleEditPhoto}/>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 px-6">
              <CameraIcon className="w-20 h-20 mx-auto text-gray-400"/>
              <h2 className="mt-4 text-2xl font-semibold text-gray-700">ยังไม่มีรูปภาพ</h2>
              <p className="mt-2 text-gray-500">กดปุ่ม "ถ่ายภาพ" เพื่อเริ่มบันทึกรูปภาพแรกของคุณ</p>
          </div>
        )}
      </main>

      <input
        type="file"
        accept="image/*"
        capture="environment"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
      />
      
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-transparent flex justify-center z-20">
         <button
            onClick={handleTakePhotoClick}
            disabled={isCapturing}
            className="flex items-center justify-center w-48 h-14 px-6 py-3 bg-blue-600 text-white font-bold rounded-full shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transform hover:scale-110 transition-all duration-300 disabled:bg-gray-400 disabled:cursor-wait"
            >
            {isCapturing ? (
                <>
                <LoadingSpinner />
                <span className="ml-3">กำลังประมวลผล...</span>
                </>
            ) : (
                <>
                <CameraIcon className="w-7 h-7 mr-2"/>
                <span>ถ่ายภาพ</span>
                </>
            )}
            </button>
      </div>

      <CaptureModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onSave={handleSavePhoto}
        imageDataUrl={newImageDataUrl}
        coordinates={newImageCoords}
        isLocating={isLocating}
      />
    </div>
  );
};

export default App;
