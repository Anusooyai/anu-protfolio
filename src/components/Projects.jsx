import { content } from '../data/content';
import { Section } from './ui/Section';
import { Card } from './ui/Card';
import { ExternalLink } from 'lucide-react';
import { GithubIcon } from './ui/SocialIcons';
import styles from './Projects.module.css';

export function Projects() {
  const { projects } = content;

  return (
    <Section id="projects" title={projects.title} accentText="Selected work" className={styles.projectsSection}>
      <div className={`grid md:grid-cols-2 lg:grid-cols-3 gap-32 ${styles.projectsGrid}`}>
        {projects.items.map((project) => (
          <Card key={project.id} className={styles.projectCard}>
            <div className={styles.projectContent}>
              <h3>{project.title}</h3>
              <p className={styles.description}>{project.description}</p>
              
              <div className={styles.details}>
                <strong>Problem:</strong> {project.problem}
              </div>
              <div className={styles.details}>
                <strong>Solution:</strong> {project.solution}
              </div>
            </div>

            <div className={styles.projectFooter}>
              <div className={styles.tags}>
                {project.tags.map((tag, idx) => (
                  <span key={idx} className={styles.tag}>{tag}</span>
                ))}
              </div>
              <div className={styles.links}>
                {project.link !== '#' && (
                  <a href={project.link} target="_blank" rel="noopener noreferrer" aria-label={`View code for ${project.title}`}>
                    <GithubIcon size={20} />
                  </a>
                )}
                {project.demoLink !== '#' && (
                  <a href={project.demoLink} target="_blank" rel="noopener noreferrer" aria-label={`View demo for ${project.title}`}>
                    <ExternalLink size={20} />
                  </a>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}
