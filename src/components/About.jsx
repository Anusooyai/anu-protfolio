import { content } from '../data/content';
import { Section } from './ui/Section';
import styles from './About.module.css';
import phoneImg from '../assets/hellophone.jpeg';

export function About() {
  const { about } = content;

  return (
    <Section id="about" title={about.title} accentText="A little bit" className={styles.aboutSection}>
      <div className={styles.aboutGrid}>
        
        <div className={styles.illustrationCard}>
          <div className={styles.blob}>
            <span className={styles.blobText}>Creative &<br/>Driven</span>
          </div>
          <img 
            src={phoneImg} 
            alt="Decorative telephone" 
            className={styles.telephone}
            aria-hidden="true" 
          />
        </div>

        <div className={styles.textColumn}>
          <p>{about.background}</p>
          <p>{about.interests}</p>
          <p>{about.careerDirection}</p>
        </div>

      </div>
    </Section>
  );
}
