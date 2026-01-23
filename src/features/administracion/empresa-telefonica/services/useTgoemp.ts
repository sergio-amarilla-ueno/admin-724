import api from "../../../../api/axios";
import {type Tgoemp } from '../types/index';

export const getTgoemp = async (): Promise<Tgoemp[]> => {
  const response = await api.get(`/tgoemp`);
  return response.data.data;
};