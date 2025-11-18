
import React, { useState, useEffect } from 'react';
import { MapPinIcon, LoadingSpinner } from './icons';

interface CaptureModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (name: string) => void;
  imageDataUrl: string | null;
  coordinates: GeolocationCoordinates | null;
  isLocating: boolean;
}

const CaptureModal: React.FC<CaptureModalProps> = ({ isOpen, onClose, onSave, imageDataUrl, coordinates, isLocating }) => {
  const [name, setName] = useState('');

  useEffect(() => {
    if (isOpen) {
      const now = new Date();
      const defaultName = `ภาพถ่าย ณ ${now.toLocaleDateString('th-TH')} ${now.toLocaleTimeString('th-TH')}`;
      setName(defaultName);
    }
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  const handleSave = () => {
    if (name.trim() === '') {
      alert('กรุณาใส่ชื่อรูปภาพ');
      return;
    }
    onSave(name.trim());
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md max-h-full overflow-y-auto">
        <div className="p-6">
          <h2 className="text-xl font-bold mb-4 text-gray-800">บันทึกรูปภาพใหม่</h2>
          
          {imageDataUrl && (
            <div className="mb-4">
              <img src={imageDataUrl} alt="Preview" className="w-full h-auto rounded-md object-contain max-h-64" />
            </div>
          )}

          <div className="mb-4">
            <label htmlFor="photoName" className="block text-sm font-medium text-gray-700 mb-1">ชื่อรูปภาพ</label>
            <input
              type="text"
              id="photoName"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div className="mb-6 p-3 bg-gray-100 rounded-md">
            <h3 className="text-sm font-medium text-gray-700 mb-2 flex items-center">
              <MapPinIcon className="w-5 h-5 mr-2 text-gray-500"/>
              พิกัดที่บันทึก
            </h3>
            {isLocating && <p className="text-gray-600">กำลังค้นหาตำแหน่ง...</p>}
            {!isLocating && coordinates ? (
              <p className="text-gray-800 font-mono text-sm">
                ละติจูด: {coordinates.latitude.toFixed(6)}<br/>
                ลองจิจูด: {coordinates.longitude.toFixed(6)}
              </p>
            ) : !isLocating && (
              <p className="text-red-500">ไม่สามารถระบุตำแหน่งได้</p>
            )}
          </div>
          
          <div className="flex justify-end space-x-3">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-gray-300 text-gray-800 rounded-md hover:bg-gray-400 transition-colors"
            >
              ยกเลิก
            </button>
            <button
              onClick={handleSave}
              disabled={isLocating || !coordinates}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-blue-300 disabled:cursor-not-allowed transition-colors"
            >
              บันทึก
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaptureModal;
