import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { GameDto, GameListResponse } from '../model/types';
import { env } from '@/shared/constants';

const baseUrl = env.nodeEnv === 'development' ? '/api' : env.apiBaseUrl;

export const gameApi = createApi({
  reducerPath: 'gameApi',
  baseQuery: fetchBaseQuery({ baseUrl }),
  endpoints: (builder) => ({
    getGameList: builder.query<GameDto[], void>({
      query: () => '/pragmatic/game/list?partner_name=belparyaj',
      transformResponse: (response: GameListResponse) => response?.result
    })
  })
});

export const { useGetGameListQuery } = gameApi;
