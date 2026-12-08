import { api } from '../../../conf/Api';

export interface Offer {
  id: number;
  name: string;
  code: string;
  discountPercentage: number;
  isUsed: boolean;
}

export const getAvailableOffers = async (): Promise<Offer[]> => {
  const response = await api.get<Offer[]>('/offers');
  return response.data;
};
