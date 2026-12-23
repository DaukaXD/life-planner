import React from 'react';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  elevated?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const paddingMap = {
  none: '',
  sm: 'p-3',
  md: 'p-4',
  lg: 'p-5',
};

export const GlassCard: React.FC<GlassCardProps> = ({
  elevated = false,
  padding = 'md',
  className = '',
  children,
  ...rest
}) => {
  return (
    <div
      className={`${elevated ? 'glass-card-elevated' : 'glass-card'} ${paddingMap[padding]} transition-all duration-200 ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
};