"use client";

import React, { useState } from 'react';
import { Upload, X } from 'lucide-react';

const XrayUpload = ({ onFileSelect }) => {
  const [preview, setPreview] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      onFileSelect(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const removeFile = () => {
    onFileSelect(null);
    setPreview(null);
  };

  return (
    <div className="space-y-4">
      {!preview ? (
        <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-slate-300 rounded-xl cursor-pointer hover:bg-slate-50 hover:border-emerald-400 transition-all">
          <Upload className="text-slate-400 mb-2" size={32} />
          <span className="text-sm text-slate-500">Upload Chest X-ray (JPEG/PNG)</span>
          <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
        </label>
      ) : (
        <div className="relative group">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={preview} alt="X-ray Preview" className="w-full h-48 object-cover rounded-xl" />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl flex items-center justify-center">
            <button onClick={removeFile} className="bg-white p-2 rounded-full text-red-500 shadow-lg">
              <X size={20} />
            </button>
          </div>
          <div className="absolute bottom-2 left-2 bg-emerald-500 text-white text-[10px] px-2 py-1 rounded">
            IMAGE READY
          </div>
        </div>
      )}
    </div>
  );
};

export default XrayUpload;
