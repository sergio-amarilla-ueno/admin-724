import { useState, useEffect } from 'react';
import api from '../../../api/axios';

export const useTgoper = () => {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  

  const fetchTgoper = async () => {
    setLoading(true);
    try {
      const response = await api('http://localhost:8000/tgoper');
      const result = await response.data;
      console.log(result);
      setData(result.data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const updateTgoper = async (payload: any) => {
    console.log(payload);
    const response = await fetch('http://localhost:81', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!response.ok) throw new Error('Error al actualizar');
    await fetchTgoper(); // Recargar datos
  };

  useEffect(() => { fetchTgoper(); }, []);

  return { data, loading, error, refresh: fetchTgoper, updateTgoper};
};