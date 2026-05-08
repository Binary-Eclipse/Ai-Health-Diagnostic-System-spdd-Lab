"use client";

import { useState } from 'react';
import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_AI_API_URL || 'http://localhost:5000/api';

const useTriage = () => {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const submitTriage = async (symptoms, file) => {
    setLoading(true);
    setError(null);
    setResult(null);

    const formData = new FormData();
    formData.append('symptoms', symptoms);
    if (file) {
      formData.append('xray', file);
    }

    try {
      const response = await axios.post(`${API_URL}/triage`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setResult(response.data);

      // Save to history via Next.js API route
      await fetch('/api/history', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          symptoms,
          triage_level: response.data?.data?.triage_level,
          assessment: response.data?.data?.assessment,
          cnn_analysis: response.data?.data?.cnn_analysis || null,
          createdAt: new Date().toISOString(),
        }),
      });
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Server error occurred');
    } finally {
      setLoading(false);
    }
  };

  return { submitTriage, result, loading, error };
};

export default useTriage;
