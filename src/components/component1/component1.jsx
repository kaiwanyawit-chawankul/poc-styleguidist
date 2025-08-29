// ...existing code...
import React from 'react';

const Component1 = ({
  title = 'Component 1',
  variant = 'primary',
  onClick,
  className = '',
  children,
  ...rest
}) => {
  const styles = {
    padding: 12,
    borderRadius: 8,
    border: '1px solid',
    background: variant === 'primary' ? '#0366d6' : '#f3f4f6',
    color: variant === 'primary' ? '#fff' : '#111827',
    cursor: onClick ? 'pointer' : 'default',
    display: 'inline-block',
  };

  return (
    <div
      role="group"
      aria-label={title}
      onClick={onClick}
      className={className}
      style={styles}
      {...rest}
    >
      <div style={{ fontWeight: 600 }}>{title}</div>
      {children ? <div style={{ marginTop: 8 }}>{children}</div> : null}
    </div>
  );
};

export default Component1;