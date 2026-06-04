import './Section.css';

export const Section = ({
  children,
  size = 'md',
  variant = 'default',
  className = '',
  ...props
}) => {
  return (
    <section className={`section section-${size} section-${variant} ${className}`} {...props}>
      {children}
    </section>
  );
};

export const SectionContainer = ({ children, className = '' }) => {
  return <div className={`section-container ${className}`}>{children}</div>;
};

export const SectionHeader = ({ title, subtitle, className = '' }) => {
  return (
    <div className={`section-header ${className}`}>
      {title && <h2 className="section-title">{title}</h2>}
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
};

export const Grid = ({ children, columns = 3, gap = 'md', className = '' }) => {
  return (
    <div
      className={`grid-auto grid-col-${columns} grid-gap-${gap} ${className}`}
      style={{
        '--cols': columns,
        '--gap': gap === 'sm' ? '1rem' : gap === 'lg' ? '3rem' : '2rem',
      }}
    >
      {children}
    </div>
  );
};
