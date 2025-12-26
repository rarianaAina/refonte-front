import React from 'react';
import '../../../styles/button.css';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  children: React.ReactNode;
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
}

export const Button: React.FC<ButtonProps> = ({
  variant = '',
  size = 'md',
  loading = false,
  icon,
  iconPosition = 'left',
  children,
  className = '',
  disabled,
  ...props
}) => {
  const baseClass = 'btn';
  const variantClass = `btn-${variant}`;
  const sizeClass = size !== 'md' ? `btn-${size}` : '';
  const buttonClass = [
    baseClass,
    variantClass,
    sizeClass,
    className,
    loading ? 'btn-loading' : ''
  ].filter(Boolean).join(' ');

  const content = (
    <>
      {loading && (
        <span
          className="loading-spinner"
          style={{
            width: size === 'sm' ? '12px' : size === 'lg' ? '18px' : '16px',
            height: size === 'sm' ? '12px' : size === 'lg' ? '18px' : '16px'
          }}
        />
      )}
      {!loading && icon && iconPosition === 'left' && icon}
      {children}
      {!loading && icon && iconPosition === 'right' && icon}
    </>
  );

  return (
    <button
      className={buttonClass}
      disabled={disabled || loading}
      {...props}
    >
      {content}
    </button>
  );
};

export default Button;