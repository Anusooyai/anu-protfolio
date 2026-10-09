import styles from './Card.module.css';

export function Card({ children, className = '', hover = true }) {
  const cardClass = `${styles.card} ${hover ? styles.hoverable : ''} ${className}`;
  
  return (
    <div className={cardClass}>
      {children}
    </div>
  );
}
