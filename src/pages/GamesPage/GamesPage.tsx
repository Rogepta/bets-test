import { GamesCatalog } from '@/widgets/GamesCatalog';
import * as styles from './GamesPage.module.scss';

export const GamesPage = () => {
  return (
    <main className={styles.main}>
      <GamesCatalog />
    </main>
  );
};
