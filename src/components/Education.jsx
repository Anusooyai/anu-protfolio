import { content } from '../data/content';
import { Section } from './ui/Section';
import { Card } from './ui/Card';
import styles from './Education.module.css';
import starsImg from '../assets/stars.png';

export function Education() {
  const { education } = content;

  const starsDecor = (
    <div data-decor="stars" className={styles.decorStars} aria-hidden="true">
      <img src={starsImg} alt="" />
    </div>
  );

  return (
    <Section id="education" title={education.title} accentText="Journey" className={styles.educationSection} headerDecoration={starsDecor}>
      <div className={`grid md:grid-cols-2 gap-32 ${styles.educationGrid}`}>
        <div>
          <h3 className={styles.subheading}>Academic Background</h3>
          <div className={styles.timeline}>
            {education.degrees.map((degree, idx) => (
              <div key={idx} className={styles.timelineItem}>
                <div className={styles.timelineDot}></div>
                <div className={styles.timelineContent}>
                  <h4>{degree.title}</h4>
                  <span className={styles.institution}>{degree.institution}</span>
                  <span className={styles.period}>{degree.period}</span>
                  {degree.details && <p className={styles.details}>{degree.details}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className={styles.subheading}>Certifications</h3>
          <div className="grid gap-16">
            {education.certifications.map((cert, idx) => (
              <Card key={idx} className={styles.certCard}>
                <h4>{cert.name}</h4>
                {cert.issuer && <span className={styles.issuer}>{cert.issuer}</span>}
              </Card>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
