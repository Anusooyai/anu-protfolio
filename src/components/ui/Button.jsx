import styles from './Button.module.css';

export function Button({ 
  children, 
  variant = 'primary', 
  href, 
  onClick, 
  className = '',
  ...props 
}) {
  const btnClass = `${styles.button} ${styles[variant]} ${className}`;
  
  if (href) {
    // If it starts with #, smooth scroll to it
    const isAnchor = href.startsWith('#');
    
    if (isAnchor) {
      return (
        <a 
          href={href} 
          className={btnClass} 
          onClick={(e) => {
            if (onClick) onClick(e);
          }}
          {...props}
        >
          {children}
        </a>
      );
    }
    
    return (
      <a 
        href={href} 
        className={btnClass} 
        target="_blank" 
        rel="noopener noreferrer"
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button className={btnClass} onClick={onClick} {...props}>
      {children}
    </button>
  );
}
