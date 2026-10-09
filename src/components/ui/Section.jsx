import styles from './Section.module.css';

export function Section({ id, title, children, className = '', accentText = '', headerDecoration = null }) {
  return (
    <section id={id} className={`section ${styles.section} ${className}`} aria-labelledby={`${id}-title`}>
      <div className="container">
        {title && (
          <div className={`section-header reveal ${headerDecoration ? 'with-decor' : ''}`}>
            <div>
              {accentText && <span className="accent-text">{accentText}</span>}
              <h2 id={`${id}-title`} style={{ marginBottom: 0 }}>{title}</h2>
            </div>
            {headerDecoration && (
              <div className="header-decor">
                {headerDecoration}
              </div>
            )}
          </div>
        )}
        <div className="reveal delay-100">
          {children}
        </div>
      </div>
    </section>
  );
}
