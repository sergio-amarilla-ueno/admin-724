import { useState, useEffect } from 'react';

export const useServicios = () => {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchServicios = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:81/serviciosData.php');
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
    const response = await fetch('http://localhost:81/serviciosDataCreate.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!response.ok) throw new Error('Error al crear');
    await fetchServicios(); // Recargar datos
  };

  // --- FUNCIÓN PARA ACTUALIZAR ---
  const updateServicio = async (payload: any) => {
    const response = await fetch('http://localhost:81/serviciosDataUpdate.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!response.ok) throw new Error('Error al actualizar');
    await fetchServicios(); // Recargar datos
  };

  // --- FUNCIÓN PARA ELIMINAR ---
  const deleteServicio = async (id: number | string) => {
    const response = await fetch('http://localhost:81/serviciosDataDelete.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }), // Enviamos el ID al PHP
    });
    if (!response.ok) throw new Error('Error al eliminar');
    await fetchServicios(); // Recargar datos
  };

  useEffect(() => { fetchServicios(); }, []);

  return { data, loading, error, refresh: fetchServicios, createServicio, updateServicio, deleteServicio };
};