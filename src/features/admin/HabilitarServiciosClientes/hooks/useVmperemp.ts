import api from '../../../../api/axios';

export interface TelHabilitado {
    vmempid: number;
    tgoempnom: string;
    tgoempid: number;
    vmempnom: string;
    vmcelnr: string;
    vmcelest: string;
    vmcelusu: string;
    vmcelfch: string;
    vmcelhs: string;
    tgopernro: number;
}

export const getTelHabilitado = async (pernro: number): Promise<TelHabilitado[]> => {
  const response = await api.get(`/vmperemp?pernro=${pernro}`);
  return response.data.data;
};