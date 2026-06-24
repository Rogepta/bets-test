import { env } from '@/shared/constants';

export const buildGameImageUrl = (gameID: string) => {
  return `${env.imageBaseUrl}/${gameID}.png`;
};
