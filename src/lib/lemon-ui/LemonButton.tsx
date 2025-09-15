import { ButtonHTMLAttributes, ReactNode } from 'react';

type LemonButtonSize = 'xs' | 'sm' | 'md' | 'lg';
type LemonButtonType = 'primary' | 'secondary' | 'tertiary' | 'stealth';
type LemonButtonStatus = 'default' | 'muted' | 'danger' | 'warning' | 'success';

interface LemonButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'size' | 'type'> {
  children?: ReactNode;
  size?: LemonButtonSize;
  type?: LemonButtonType;
  status?: LemonButtonStatus;
  loading?: boolean;
  fullWidth?: boolean;
  icon?: ReactNode;
  iconPlacement?: 'left' | 'right';
}

const getSizeClasses = (size: LemonButtonSize): string => {
  switch (size) {
    case 'xs':
      return 'px-2 py-1 text-xs h-6';
    case 'sm':
      return 'px-3 py-1.5 text-sm h-8';
    case 'md':
      return 'px-4 py-2 text-sm h-10';
    case 'lg':
      return 'px-6 py-3 text-base h-12';
    default:
      return 'px-4 py-2 text-sm h-10';
  }
};

const getTypeClasses = (type: LemonButtonType, status: LemonButtonStatus): string => {
  const statusClasses = {
    default: '',
    muted: 'opacity-60',
    danger: 'text-red-600 border-red-300 hover:bg-red-50',
    warning: 'text-yellow-600 border-yellow-300 hover:bg-yellow-50',
    success: 'text-green-600 border-green-300 hover:bg-green-50',
  };

  const baseClasses = statusClasses[status];

  switch (type) {
    case 'primary':
      if (status === 'danger') return `${baseClasses} bg-red-600 text-white border-red-600 hover:bg-red-700`;
      if (status === 'warning') return `${baseClasses} bg-yellow-500 text-white border-yellow-500 hover:bg-yellow-600`;
      if (status === 'success') return `${baseClasses} bg-green-600 text-white border-green-600 hover:bg-green-700`;
      return `${baseClasses} bg-orange-600 text-white border-orange-600 hover:bg-orange-700`;
    
    case 'secondary':
      return `${baseClasses} bg-white text-gray-900 border-gray-300 hover:bg-gray-50`;
    
    case 'tertiary':
      return `${baseClasses} bg-transparent text-gray-700 border-transparent hover:bg-gray-100`;
    
    case 'stealth':
      return `${baseClasses} bg-transparent text-gray-600 border-transparent hover:bg-gray-50 hover:text-gray-900`;
    
    default:
      return `${baseClasses} bg-orange-600 text-white border-orange-600 hover:bg-orange-700`;
  }
};

export default function LemonButton({
  children,
  size = 'md',
  type = 'primary',
  status = 'default',
  loading = false,
  fullWidth = false,
  icon,
  iconPlacement = 'left',
  className = '',
  disabled,
  ...props
}: LemonButtonProps) {
  const sizeClasses = getSizeClasses(size);
  const typeClasses = getTypeClasses(type, status);
  const fullWidthClass = fullWidth ? 'w-full' : '';
  const disabledClasses = disabled || loading ? 'opacity-50 cursor-not-allowed' : '';

  return (
    <button
      className={`
        inline-flex items-center justify-center font-medium rounded-lg border transition-all duration-200 
        focus:outline-none focus:ring-2 focus:ring-orange-600 focus:ring-offset-2
        ${sizeClasses} ${typeClasses} ${fullWidthClass} ${disabledClasses} ${className}
      `}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
      )}
      {icon && iconPlacement === 'left' && !loading && (
        <span className={children ? 'mr-2' : ''}>{icon}</span>
      )}
      {children}
      {icon && iconPlacement === 'right' && !loading && (
        <span className={children ? 'ml-2' : ''}>{icon}</span>
      )}
    </button>
  );
}