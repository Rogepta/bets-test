import { buildGameImageUrl } from '../../model/imageUrl';
import * as styles from './GameCard.module.scss';
import { Image } from '@/shared/ui/Image';

interface GameCardProps {
  gameID: string;
  gameName: string;
}

export const GameCard = (props: GameCardProps) => {
  const { gameID, gameName } = props;

  return (
    <div className={styles.card}>
      <Image
        className={styles.image}
        src={buildGameImageUrl(gameID)}
        alt={gameName}
        loading='lazy'
        error={
          <div
            className={styles.placeholder}
            aria-label='Изображение недоступно'
          />
        }
      />
      <p className={styles.name}>{gameName}</p>
    </div>
  );
};
