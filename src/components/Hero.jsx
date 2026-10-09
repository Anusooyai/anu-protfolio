import { content } from '../data/content';
import { Button } from './ui/Button';
import styles from './Hero.module.css';
import lilyImg from '../assets/lily.png';
import catImg from '../assets/cat.cutout.png';

export function Hero() {
  const { hero } = content;

  return (
    <section className={`section ${styles.hero}`} aria-label="Introduction">
      <div className={`container ${styles.heroGrid} ${styles.heroInner}`}>
        <div data-decor="lily" aria-hidden="true" className={styles.decorLily}>
          <img src={lilyImg} alt="" />
        </div>
        
        <div className={`${styles.textContent} reveal`}>
          <span className="accent-text" style={{ marginBottom: '8px' }}>Hello!</span>
          <h1 style={{ marginBottom: '24px' }}>{hero.headline}</h1>
          <p className={styles.intro}>{hero.intro}</p>
          
          <div className="flex flex-wrap gap-16" style={{ marginTop: '32px' }}>
            <Button href={hero.primaryButton.href} variant="primary">
              {hero.primaryButton.label}
            </Button>
            <Button href={hero.secondaryButton.href} variant="secondary">
              {hero.secondaryButton.label}
            </Button>
          </div>
        </div>

        <div className={`${styles.imageWrapper} reveal delay-200`}>
          <div data-decor="cat" aria-hidden="true" className={styles.decorCat}>
            <img src={catImg} alt="" />
          </div>
          <div className={styles.imageDecoration}></div>
          <div className={styles.imageContainer}>
            <img 
              src={hero.image} 
              alt={hero.imageAlt}
              width="500"
              height="600"
              fetchPriority="high"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
