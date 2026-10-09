import { content } from '../data/content';
import { Section } from './ui/Section';
import { Card } from './ui/Card';
import styles from './Skills.module.css';
import dogImg from '../assets/digidog.jpeg';

export function Skills() {
  const { skills } = content;

  const dogDecor = (
    <div data-decor="dog" className={styles.decorDog} aria-hidden="true">
      <img src={dogImg} alt="" />
    </div>
  );

  return (
    <Section id="skills" title={skills.title} accentText="My toolkit" className={styles.skillsSection} headerDecoration={dogDecor}>
      <div className={`grid md:grid-cols-3 gap-24 ${styles.skillsGrid}`}>
        {skills.categories.map((category, idx) => (
          <Card key={idx} className={styles.skillCard}>
            <h3>{category.title}</h3>
            <ul className={styles.skillList}>
              {category.items.map((skill, sIdx) => (
                <li key={sIdx} className={styles.skillItem}>
                  <span className={styles.skillName}>{skill.name}</span>
                  <span className={styles.skillLevel}>{skill.level}</span>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </Section>
  );
}
