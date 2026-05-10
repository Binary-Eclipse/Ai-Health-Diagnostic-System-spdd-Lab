import { useState } from 'react';
import axios from '../services/api';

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
      const response = await axios.post('/triage', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setResult(response.data);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Server error occurred');
    } finally {
      setLoading(false);
    }
  };

  return { submitTriage, result, loading, error };
};

export default useTriage;
