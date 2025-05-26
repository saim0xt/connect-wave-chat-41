
import React, { useState, useRef, useEffect } from 'react';
import { Camera, Scan, RotateCw, Download, X, FileText } from 'lucide-react';

interface DocumentScannerProps {
  onScanComplete: (scannedImageBlob: Blob) => void;
  onCancel: () => void;
}

const DocumentScanner: React.FC<DocumentScannerProps> = ({ onScanComplete, onCancel }) => {
  const [isScanning, setIsScanning] = useState(false);
  const [scannedImage, setScannedImage] = useState<string>('');
  const [brightness, setBrightness] = useState(120);
  const [contrast, setContrast] = useState(150);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    startCamera();
    return () => stopCamera();
  }, []);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          width: { ideal: 1920 },
          height: { ideal: 1080 },
          facingMode: 'environment' // Use back camera on mobile
        } 
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (error) {
      console.error('Error accessing camera:', error);
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
    }
  };

  const captureDocument = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    // Apply filters for document scanning
    ctx.filter = `brightness(${brightness}%) contrast(${contrast}%) grayscale(100%)`;
    ctx.drawImage(video, 0, 0);

    // Convert to blob and preview
    canvas.toBlob((blob) => {
      if (blob) {
        const url = URL.createObjectURL(blob);
        setScannedImage(url);
        setIsScanning(true);
        stopCamera();
      }
    }, 'image/jpeg', 0.9);
  };

  const retakePhoto = () => {
    setScannedImage('');
    setIsScanning(false);
    startCamera();
  };

  const saveDocument = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.toBlob((blob) => {
      if (blob) {
        onScanComplete(blob);
      }
    }, 'image/jpeg', 0.9);
  };

  const applyEnhancements = () => {
    if (!scannedImage) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      
      // Apply enhanced filters
      ctx.filter = `brightness(${brightness}%) contrast(${contrast}%) grayscale(100%)`;
      ctx.drawImage(img, 0, 0);
      
      // Update preview
      const newUrl = canvas.toDataURL('image/jpeg', 0.9);
      setScannedImage(newUrl);
    };
    img.src = scannedImage;
  };

  useEffect(() => {
    if (scannedImage) {
      applyEnhancements();
    }
  }, [brightness, contrast]);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 flex flex-col z-50">
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-black text-white">
        <button onClick={onCancel} className="p-2 hover:bg-gray-700 rounded-full">
          <X className="w-6 h-6" />
        </button>
        <h3 className="text-lg font-semibold flex items-center space-x-2">
          <Scan className="w-6 h-6" />
          <span>Document Scanner</span>
        </h3>
        <div className="w-10"></div>
      </div>

      {/* Camera/Preview Area */}
      <div className="flex-1 flex items-center justify-center p-4">
        {!isScanning ? (
          <div className="relative w-full max-w-lg">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              className="w-full h-auto rounded-lg"
            />
            {/* Document outline overlay */}
            <div className="absolute inset-4 border-2 border-white border-dashed rounded-lg pointer-events-none">
              <div className="absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4 border-blue-400"></div>
              <div className="absolute top-0 right-0 w-6 h-6 border-t-4 border-r-4 border-blue-400"></div>
              <div className="absolute bottom-0 left-0 w-6 h-6 border-b-4 border-l-4 border-blue-400"></div>
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b-4 border-r-4 border-blue-400"></div>
            </div>
            <p className="absolute bottom-2 left-1/2 transform -translate-x-1/2 text-white text-sm bg-black bg-opacity-50 px-2 py-1 rounded">
              Align document within the frame
            </p>
          </div>
        ) : (
          <div className="w-full max-w-lg">
            <img
              src={scannedImage}
              alt="Scanned document"
              className="w-full h-auto rounded-lg"
            />
          </div>
        )}
      </div>

      <canvas ref={canvasRef} className="hidden" />

      {/* Controls */}
      <div className="bg-gray-900 text-white p-4">
        {!isScanning ? (
          <div className="flex justify-center">
            <button
              onClick={captureDocument}
              className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors"
            >
              <Camera className="w-8 h-8" />
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Enhancement Controls */}
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium mb-2">Brightness</label>
                <input
                  type="range"
                  min="80"
                  max="160"
                  value={brightness}
                  onChange={(e) => setBrightness(Number(e.target.value))}
                  className="w-full"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Contrast</label>
                <input
                  type="range"
                  min="100"
                  max="200"
                  value={contrast}
                  onChange={(e) => setContrast(Number(e.target.value))}
                  className="w-full"
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-center space-x-4">
              <button
                onClick={retakePhoto}
                className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
              >
                Retake
              </button>
              <button
                onClick={saveDocument}
                className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
              >
                <FileText className="w-5 h-5" />
                <span>Save Document</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DocumentScanner;
