export interface GameDto {
  gameID: string;
  gameName: string;
  gameTypeID: string;
  technology: string;
  platform: string;
  firstSeenAt: string;
}

export interface GameListResponse {
  result: GameDto[];
  status: number;
  error_message: string;
}
