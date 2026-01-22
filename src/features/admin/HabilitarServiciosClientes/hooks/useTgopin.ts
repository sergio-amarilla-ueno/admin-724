import api from '../../../../api/axios';

export interface Tgopin {
  tgopernro: number;
  tgonombre: string;
  tgopindoc: string;
  tgopintdc: string;
  tgofchact: string;
  tgofchant: string;
  tgohsact: string;
  tgopinest: string;
  tgousuact: string;
}

export const getTgopin = async (pernro: number): Promise<Tgopin[]> => {
  const response = await api.get(`/tgopin?pernro=${pernro}`);
  return response.data.data;
};