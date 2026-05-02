import React, { useState } from 'react';
import { Mic, MicOff } from 'lucide-react';

const SymptomInput = ({ value, onChange }) => {
  const [isListening, setIsListening] = useState(false);

  // Bengali Voice-to-Text Placeholder
  const toggleListening = () => {
    setIsListening(!isListening);
    if (!isListening) {
      // In a real app, use Web Speech API or Gemini Voice API
      console.log("Listening for Bengali voice input...");
      setTimeout(() => {
        onChange(value + " (Voice transcript: আমায় খুব জ্বর আর কাশি হচ্ছে)");
        setIsListening(false);
      }, 2000);
    }
  };

  return (
    <div className="relative">
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Describe how you feel in English or Bengali..."
        className="w-full h-32 p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all outline-none"
      />
      <button
        onClick={toggleListening}
        className={`absolute bottom-3 right-3 p-2 rounded-full transition-colors ${
          isListening ? 'bg-red-100 text-red-600 animate-pulse' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
        }`}
      >
        {isListening ? <MicOff size={20} /> : <Mic size={20} />}
      </button>
      <p className="mt-2 text-xs text-slate-400">Supported: Text, Bengali Voice</p>
    </div>
  );
};

export default SymptomInput;
