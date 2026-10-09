import { content } from '../data/content';
import { Mail, ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './ui/SocialIcons';
import styles from './Footer.module.css';
import lilyImg from '../assets/lily.png';

export function Footer() {
  const { contact } = content;
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className={styles.footer}>
      <div className="container">
        <div data-decor="lily" aria-hidden="true" className={styles.decorLily}>
          <img src={lilyImg} alt="" />
        </div>
        <div className={`grid md:grid-cols-2 gap-48 items-center ${styles.footerInner}`}>
          
          <div className="reveal">
            <span className="accent-text">Say Hello</span>
            <h2>{contact.title}</h2>
            <p className={styles.message}>{contact.message}</p>
            
            <a href={`mailto:${contact.email}`} className={styles.emailLink}>
              {contact.email}
            </a>
          </div>

          <div className={`${styles.socialLinks} reveal delay-100`}>
            {contact.linkedin !== '#' && (
              <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <LinkedinIcon size={24} />
              </a>
            )}
            {contact.github !== '#' && (
              <a href={contact.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <GithubIcon size={24} />
              </a>
            )}
            <a href={`mailto:${contact.email}`} aria-label="Email">
              <Mail size={24} />
            </a>
          </div>

        </div>

        <div className={styles.bottomBar}>
          <p>&copy; {year} Anusooyai Shanmugam. All rights reserved.</p>
          <button onClick={scrollToTop} className={styles.backToTop} aria-label="Back to top">
            <ArrowUp size={20} />
          </button>
        </div>
      </div>
    </footer>
  );
}
