import { useState, useEffect, useCallback } from 'react';
import api from '../../../../api/axios';

export const useTgoper = () => {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [totalCount, setTotalCount] = useState(0);

  const fetchTgoper = useCallback(async (page: number = 1, pageSize: number = 10, nombre: string = "") => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        pageSize: pageSize.toString(),
        pageNumber: page.toString(),
      });

      // Solo agregar el filtro si el campo buscador tiene contenido
      if (nombre.trim() !== "") {
        params.append('nombre', nombre);
      }

      const response = await api.get(`tgoper?${params.toString()}`);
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

//new

export interface Tgoper {
  tgopernro: number;
  tgotpdoc: string;
  tgodoc: string;
  primercelular: string;
  tgonombre: string;
  tgoestado: string;
  tgopercac: number;
}

export const getTgoperPernro = async (pernro: number): Promise<Tgoper> => {
  const response = await api.get(`/tgoper?pernro=${pernro}`);
  return response.data.data[0];
};