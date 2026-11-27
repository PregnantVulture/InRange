'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';

export default function AIScanMealPage() {
  const [images, setImages] = useState<{ file: File; preview: string }[]>([]);
  const [scanning, setScanning] = useState(false);
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [cameraError, setCameraError] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);

  const handleFilesSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const newFiles = Array.from(e.target.files).map(file => ({
      file,
      preview: URL.createObjectURL(file),
    }));
    setImages(prev => [...prev, ...newFiles]);
  };

  const removeImage = (index: number) => {
    setImages(prev => {
      const updated = [...prev];
      URL.revokeObjectURL(updated[index].preview);
      updated.splice(index, 1);
      return updated;
    });
  };

  const startCamera = async () => {
    setCameraError('');
    setIsCameraOpen(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
        audio: false,
      });
      mediaStreamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error('Camera access error:', err);
      setCameraError('Unable to access camera. Please check permissions or use device storage upload.');
    }
  };

  const stopCamera = () => {
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach(track => track.stop());
      mediaStreamRef.current = null;
    }
    setIsCameraOpen(false);
  };

  const capturePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return;
    const video = videoRef.current;
    const canvas = canvasRef.current;

    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob((blob) => {
      if (!blob) return;
      const file = new File([blob], `meal-capture-${Date.now()}.jpg`, { type: 'image/jpeg' });
      const preview = URL.createObjectURL(file);
      setImages(prev => [...prev, { file, preview }]);
      stopCamera();
    }, 'image/jpeg', 0.9);
  };

  useEffect(() => {
    return () => {
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const handleStartAnalysis = () => {
    if (images.length === 0) {
      alert('Please attach or take at least one photo first.');
      return;
    }
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
      alert('Images ready! AI analysis integration will be implemented in the next step.');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center gap-4">
          <Link href="/log/meal" className="text-gray-600 hover:text-gray-900 text-sm font-medium">
            &larr; Back to Meal Options
          </Link>
          <h1 className="text-xl font-bold text-gray-900">AI Smart Food Scan</h1>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-2">Upload Meal Photos or Nutrition Label</h2>
          <p className="text-sm text-gray-600 mb-6">
            Take 2-3 photos from different angles using your camera or upload existing images from your device.
          </p>

          {/* Hidden File Input */}
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFilesSelected}
            multiple
            accept="image/*"
            className="hidden"
          />

          {/* Dropzone & Action Buttons */}
          <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center bg-gray-50 mb-6">
            <div className="text-4xl mb-3">📸</div>
            <p className="text-sm font-semibold text-gray-800 mb-1">Attach photos of your meal</p>
            <p className="text-xs text-gray-500 mb-6">Take 2-3 photos from different angles for best results</p>

            <div className="flex flex-col sm:flex-row justify-center gap-3">
              <button
                type="button"
                onClick={startCamera}
                className="px-5 py-2.5 bg-blue-600 text-white font-semibold text-sm rounded-lg hover:bg-blue-700 transition shadow-sm"
              >
                Open Camera 📷
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-5 py-2.5 bg-white text-gray-800 font-semibold text-sm rounded-lg border border-gray-300 hover:bg-gray-100 transition shadow-sm"
              >
                Choose from Device 📁
              </button>
            </div>
          </div>

          {/* Camera Modal Viewfinder */}
          {isCameraOpen && (
            <div className="fixed inset-0 z-50 bg-black/80 flex flex-col items-center justify-center p-4">
              <div className="bg-white rounded-2xl max-w-lg w-full p-4 overflow-hidden shadow-2xl relative">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="font-bold text-gray-900 text-lg">Take Meal Photo</h3>
                  <button
                    onClick={stopCamera}
                    className="text-gray-500 hover:text-gray-800 font-bold text-xl px-2"
                  >
                    &times;
                  </button>
                </div>

                {cameraError ? (
                  <div className="bg-red-50 text-red-600 p-4 rounded-lg text-sm mb-4">
                    {cameraError}
                  </div>
                ) : (
                  <div className="relative rounded-xl overflow-hidden bg-black aspect-video mb-4 flex items-center justify-center">
                    <video
                      ref={videoRef}
                      autoPlay
                      playsInline
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <canvas ref={canvasRef} className="hidden" />

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={stopCamera}
                    className="flex-1 py-2.5 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-100 transition"
                  >
                    Cancel
                  </button>
                  {!cameraError && (
                    <button
                      type="button"
                      onClick={capturePhoto}
                      className="flex-1 py-2.5 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition shadow-sm"
                    >
                      Capture Photo 📸
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Image Previews Grid */}
          {images.length > 0 && (
            <div className="mb-6">
              <h3 className="text-sm font-bold text-gray-900 mb-3">Attached Photos ({images.length})</h3>
              <div className="grid grid-cols-3 gap-4">
                {images.map((img, idx) => (
                  <div key={idx} className="relative group rounded-lg overflow-hidden border border-gray-200 aspect-square bg-gray-100">
                    <img src={img.preview} alt={`Meal ${idx + 1}`} className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => removeImage(idx)}
                      className="absolute top-2 right-2 bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold shadow hover:bg-red-700 transition"
                      title="Remove image"
                    >
                      &times;
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          <button
            onClick={handleStartAnalysis}
            disabled={scanning || images.length === 0}
            className="w-full py-3 bg-blue-600 text-white font-semibold text-base rounded-lg hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-blue-600/20"
          >
            {scanning ? 'Preparing Images...' : 'Lets Count Your Calories'}
          </button>
        </div>
      </main>
    </div>
  );
}
