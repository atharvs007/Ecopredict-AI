import React, { useState } from 'react';
import { Image as ImageIcon, X } from 'lucide-react';

export default function UploadDataPage() {
  const [selectedImage, setSelectedImage] = useState(null);

  // Handle the image selection
  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      // Create a temporary URL to preview the uploaded image
      setSelectedImage(URL.createObjectURL(e.target.files[0]));
    }
  };

  // Clear the selected image
  const clearImage = () => setSelectedImage(null);

  return (
    <div className="animate-in slide-in-from-bottom-4 duration-500">
      <div className="mb-6 md:mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-800">Upload Meter Image</h1>
        <p className="text-sm md:text-base text-slate-500 mt-2">Upload a photo of your smart meter or physical energy bill for AI processing and prediction.</p>
      </div>
      
      {!selectedImage ? (
        <div className="relative border-2 border-dashed border-slate-300 hover:border-blue-500 bg-white hover:bg-slate-50 transition-colors p-8 md:p-16 rounded-xl text-center group cursor-pointer mx-auto">
          {/* Hidden file input overlaying the entire box */}
          <input 
            type="file" 
            accept="image/png, image/jpeg, image/jpg" 
            onChange={handleImageChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          />
          <div className="bg-slate-100 w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6 group-hover:scale-110 transition-transform">
            <ImageIcon size={32} className="text-slate-400 group-hover:text-blue-500 md:w-10 md:h-10" />
          </div>
          <h3 className="text-lg md:text-xl font-bold text-slate-800 mb-2">Upload Image for Prediction</h3>
          <p className="text-xs md:text-sm text-slate-500 mb-6 px-4">Supported formats: JPG, PNG, JPEG (Max 10MB)</p>
          <button className="px-5 py-2 md:px-6 md:py-3 bg-blue-600 text-white text-sm md:text-base font-medium rounded-md hover:bg-blue-700 transition-colors shadow-sm pointer-events-none">
            Browse Images
          </button>
        </div>
      ) : (
        <div className="bg-white p-6 md:p-10 rounded-xl border border-slate-200 shadow-sm text-center mx-auto transition-all">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Image Preview</h3>
          <div className="relative inline-block mb-6">
            <img 
              src={selectedImage} 
              alt="Meter Preview" 
              className="max-h-64 md:max-h-80 rounded-lg object-contain border border-slate-200 shadow-sm" 
            />
            <button 
              onClick={clearImage}
              className="absolute -top-3 -right-3 bg-red-500 text-white rounded-full p-1.5 hover:bg-red-600 shadow-md transition-colors"
              title="Remove Image"
            >
              <X size={18} />
            </button>
          </div>
          <div className="max-w-md mx-auto">
            <button className="w-full py-3 md:py-4 bg-emerald-500 text-white rounded-lg text-lg font-bold hover:bg-emerald-600 transition-colors shadow-md">
              Process Image & Predict
            </button>
          </div>
        </div>
      )}
    </div>
  );
}