import { useState, useEffect } from 'react';

export const useServicios = () => {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchServicios = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:81');
      const result = await response.json();
      setData(result);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // --- FUNCIÓN PARA CREAR ---
  const createServicio = async (payload: any) => {
    const response = await fetch('http://localhost:81', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!response.ok) throw new Error('Error al crear');
    await fetchServicios(); // Recargar datos
  };

  // --- FUNCIÓN PARA ACTUALIZAR ---
  const updateServicio = async (payload: any) => {
    console.log(payload);
    const response = await fetch('http://localhost:81', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!response.ok) throw new Error('Error al actualizar');
    await fetchServicios(); // Recargar datos
  };

  // --- FUNCIÓN PARA ELIMINAR ---
  const deleteServicio = async (id: string | number) => {
    // Usamos backticks `` para meter el ID directamente en la URL
    const response = await fetch(`http://localhost:81/?id=${id}`, {
      method: 'DELETE', // O 'DELETE' según soporte tu servidor PHP
    });

    if (!response.ok) throw new Error('Error al eliminar el registro');

    // Importante: Volver a pedir los datos para que el cliente desaparezca de la tabla
    await fetchServicios(); 
  };

  useEffect(() => { fetchServicios(); }, []);

  return { data, loading, error, refresh: fetchServicios, createServicio, updateServicio, deleteServicio };
};