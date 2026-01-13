import { useState, useEffect, useCallback } from 'react';
import api from '../../../api/axios';

export const useTgoper = () => {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [totalCount, setTotalCount] = useState(0);

  const fetchTgoper = useCallback(async (page: number = 1, pageSize: number = 10) => {
    setLoading(true);
    try {
      
      const response = await api.get(`http://localhost:8000/tgoper?pageSize=${pageSize}&pageNumber=${page}`);
      const result = response.data;
      
      setData(result.data || []);
      setTotalCount(result.total || 0);
    } catch (err: any) {
      setError(err.message || 'Error al obtener datos');
    } finally {
      setLoading(false);
    }
  }, []);

  const updateTgoper = async (payload: any) => {
    const response = await fetch('http://localhost:81', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!response.ok) throw new Error('Error al actualizar');
    await fetchTgoper(1, 10); 
  };

  useEffect(() => { 
    fetchTgoper(1, 10); 
  }, [fetchTgoper]);

  return { data, loading, error, totalCount, refresh: fetchTgoper, updateTgoper };
};