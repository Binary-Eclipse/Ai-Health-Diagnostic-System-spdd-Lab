import React, { useState } from 'react';
import SymptomInput from './components/SymptomInput';
import XrayUpload from './components/XrayUpload';
import TriageDisplay from './components/TriageDisplay';
import PriceTicker from './components/PriceTicker';
import useTriage from './hooks/useTriage';
import { Activity } from 'lucide-react';

function App() {
  const [symptoms, setSymptoms] = useState('');
  const [file, setFile] = useState(null);
  const { submitTriage, result, loading, error } = useTriage();

  const handleSubmit = async () => {
    await submitTriage(symptoms, file);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans">
      <header className="max-w-4xl mx-auto mb-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Activity className="text-emerald-600 w-8 h-8" />
          <h1 className="text-2xl font-bold text-slate-800">AI Health Diagnostic (BD)</h1>
        </div>
        <PriceTicker />
      </header>

      <main className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        <section className="space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h2 className="text-lg font-semibold mb-4 text-slate-700">1. Describe Symptoms</h2>
            <SymptomInput value={symptoms} onChange={setSymptoms} />
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h2 className="text-lg font-semibold mb-4 text-slate-700">2. Upload X-ray (Optional)</h2>
            <XrayUpload onFileSelect={setFile} />
          </div>

          <button
            onClick={handleSubmit}
            disabled={loading || !symptoms}
            className={`w-full py-4 rounded-xl font-bold text-white transition-all ${
              loading ? 'bg-slate-400' : 'bg-emerald-600 hover:bg-emerald-700 shadow-lg shadow-emerald-200'
            }`}
          >
            {loading ? 'Analyzing with Gemini AI...' : 'Run Diagnostic'}
          </button>
        </section>

        <section>
          <TriageDisplay result={result} loading={loading} error={error} />
        </section>
      </main>

      <footer className="max-w-4xl mx-auto mt-12 text-center text-slate-400 text-sm">
        <p>© 2026 AI Health Bangladesh. Not a replacement for professional medical advice.</p>
      </footer>
    </div>
  );
}

export default App;
