"use client";

import React, { useState, useRef, useCallback } from "react";
import {
    Activity,
    FileText,
    LayoutGrid,
    FlaskConical,
    BookImage,
    UploadCloud,
    CheckCircle2,
    X,
    Brain,
    SquareCheckBig,
} from "lucide-react";

const scanTypes = [
    { id: "xray", label: "X-ray", icon: Activity },
    { id: "mri", label: "MRI", icon: Brain },
    { id: "ct", label: "CT Scan", icon: LayoutGrid },
    { id: "blood", label: "Blood Test Report", icon: FlaskConical },
    { id: "prescription", label: "Prescription Image", icon: BookImage },
];

const aiFeatures = [
    { label: "Advanced deep learning algorithms", icon: SquareCheckBig },
    { label: "95%+ diagnostic accuracy", icon: SquareCheckBig },
    { label: "Instant results in seconds", icon: SquareCheckBig },
    { label: "Detailed diagnostic reports", icon: SquareCheckBig },
    { label: "HIPAA compliant & secure", icon: SquareCheckBig },
];

const uploadGuidelines = [
    "Ensure images are clear and well-lit",
    "Upload complete reports (all pages)",
    "Supported formats: JPG, PNG, PDF",
    "Maximum file size: 10MB",
    "Data is encrypted and secure",
];


const MedicalUploadPage = () => {
    const [selectedScan, setSelectedScan] = useState(null);
    const [isDragging, setIsDragging] = useState(false);
    const [uploadedFile, setUploadedFile] = useState(null);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [isUploading, setIsUploading] = useState(false);
    const fileInputRef = useRef(null);

    const handleFile = useCallback((file) => {
        if (!file) return;
        const allowed = ["image/jpeg", "image/png", "application/pdf"];
        if (!allowed.includes(file.type)) { alert("Use JPG, PNG, or PDF."); return; }
        if (file.size > 10 * 1024 * 1024) { alert("Max file size is 10MB."); return; }

        setUploadedFile(file);
        setIsUploading(true);
        setUploadProgress(0);

        const iv = setInterval(() => {
            setUploadProgress((p) => {
                if (p >= 100) { clearInterval(iv); setIsUploading(false); return 100; }
                return p + 4;
            });
        }, 50);
    }, []);

    const handleDrop = useCallback((e) => {
        e.preventDefault();
        setIsDragging(false);
        handleFile(e.dataTransfer.files[0]);
    }, [handleFile]);

    const handleRemove = () => {
        setUploadedFile(null);
        setUploadProgress(0);
        setIsUploading(false);
        if (fileInputRef.current) fileInputRef.current.value = "";
    };

    const canAnalyze = Boolean(uploadedFile && !isUploading && selectedScan);

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
            <div className="w-full max-w-[95%] mx-auto px-2 sm:px-4 lg:px-2 py-8">

                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-slate-900 mb-2">Upload Medical Scan</h1>
                    <p className="text-slate-600 dark:text-black text-lg">
                        Upload your medical reports or scans for AI-powered analysis
                    </p>
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-10 gap-6">

                    {/* ── Left (7/10) ──*/}
                    <div className="xl:col-span-7 flex flex-col gap-6">

                        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                            <h2 className="text-base font-semibold text-slate-800 mb-4">Select Scan Type</h2>
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                {scanTypes.map(({ id, label, icon: Icon }) => (
                                    <button
                                        key={id}
                                        onClick={() => setSelectedScan(id)}
                                        className={`flex items-center gap-3 px-4 py-4 rounded-xl border-2 text-left w-full
                      transition-all duration-200 cursor-pointer focus:outline-none
                      ${selectedScan === id
                                                ? "border-emerald-500 bg-emerald-50 text-emerald-700 shadow-sm"
                                                : "border-slate-200 bg-slate-50 text-slate-600 hover:border-emerald-400 hover:bg-emerald-50 hover:text-emerald-600"
                                            }`}
                                    >
                                        <div>
                                            <Icon
                                                size={20}
                                                className={selectedScan === id ? "text-emerald-500 flex-shrink-0" : "text-slate-400 flex-shrink-0"}
                                            />
                                            <span className="text-sm font-medium leading-tight">{label}</span>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">

                            <div
                                onDrop={handleDrop}
                                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                                onDragLeave={() => setIsDragging(false)}
                                onClick={() => fileInputRef.current?.click()}
                                className={`flex flex-col items-center justify-center gap-4 border-2 border-dashed
                  rounded-xl py-14 px-6 cursor-pointer transition-all duration-200
                  ${isDragging
                                        ? "border-emerald-500 bg-emerald-50"
                                        : "border-slate-300 bg-slate-50 hover:border-emerald-400 hover:bg-emerald-50"
                                    }`}
                            >
                                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center">
                                    <UploadCloud size={30} className="text-emerald-500" />
                                </div>

                                <div className="text-center">
                                    <p className="text-base font-semibold text-slate-800">Drag and drop your file here</p>
                                    <p className="text-sm text-slate-400 mt-1">or</p>
                                </div>

                                <button
                                    onClick={(e) => { e.stopPropagation(); fileInputRef.current?.click(); }}
                                    className="bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-white
                    text-sm font-semibold px-6 py-2.5 rounded-lg transition-colors duration-200 shadow-sm"
                                >
                                    Browse Files
                                </button>

                                <p className="text-xs text-slate-400">Supported formats: JPG, PNG, PDF (Max 10MB)</p>

                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    accept=".jpg,.jpeg,.png,.pdf"
                                    className="hidden"
                                    onChange={(e) => handleFile(e.target.files[0])}
                                />
                            </div>

                            {uploadedFile && (
                                <div className="mt-4 flex items-center gap-4 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3">
                                    <div className="w-11 h-11 bg-emerald-500 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <FileText size={20} className="text-white" />
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-semibold text-slate-800 truncate">{uploadedFile.name}</p>
                                        <p className="text-xs text-slate-500 font-mono mt-0.5">
                                            {(uploadedFile.size / 1024).toFixed(1)} KB
                                        </p>

                                        {isUploading && (
                                            <div className="mt-2 h-1.5 bg-emerald-200 rounded-full overflow-hidden">
                                                <div
                                                    className="h-full bg-emerald-500 rounded-full transition-all duration-75"
                                                    style={{ width: `${uploadProgress}%` }}
                                                />
                                            </div>
                                        )}

                                        {!isUploading && uploadProgress === 100 && (
                                            <p className="text-xs text-emerald-600 font-semibold mt-1 flex items-center gap-1">
                                                <CheckCircle2 size={12} /> Upload complete
                                            </p>
                                        )}
                                    </div>

                                    <button
                                        onClick={handleRemove}
                                        className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-lg
                      text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors duration-150"
                                    >
                                        <X size={16} />
                                    </button>
                                </div>
                            )}

                            <button
                                disabled={!canAnalyze}
                                onClick={() => canAnalyze && alert("Analysis started!")}
                                className={`mt-5 w-full py-3.5 rounded-xl text-sm font-bold tracking-wide
                  transition-all duration-200
                  ${canAnalyze
                                        ? "bg-emerald-500 hover:bg-emerald-600 active:scale-[0.99] text-white shadow-md shadow-emerald-100 cursor-pointer"
                                        : "bg-slate-200 text-slate-400 cursor-not-allowed"
                                    }`}
                            >
                                {isUploading ? `Uploading… ${uploadProgress}%` : "Analyze Scan"}
                            </button>

                            {(!selectedScan || !uploadedFile) && (
                                <p className="text-xs text-slate-400 text-center mt-2">
                                    {!selectedScan
                                        ? "Please select a scan type to continue"
                                        : "Please upload a file to continue"}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* ── Right (3/10) ── */}
                    <div className="xl:col-span-3 flex flex-col gap-6">

                        <div className="bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-2xl shadow-md p-6 text-white">
                            <div className="flex items-center gap-2 mb-5">
                                <h2 className="text-xl font-bold">AI Analysis Features</h2>
                            </div>
                            <div className="flex flex-col gap-3">
                                {aiFeatures.map(({ label, icon: Icon }) => (
                                    <div key={label} className="flex items-center gap-3">
                                        <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0">
                                            <Icon size={14} className="text-white" />
                                        </div>
                                        <span className="text-sm font-medium text-emerald-50">{label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                            <h2 className="text-base font-semibold text-slate-800 mb-4">Upload Guidelines</h2>
                            <ul className="flex flex-col gap-3">
                                {uploadGuidelines.map((g) => (
                                    <li key={g} className="flex items-start gap-2.5 text-sm text-slate-600">
                                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
                                        {g}
                                    </li>
                                ))}
                            </ul>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default MedicalUploadPage;