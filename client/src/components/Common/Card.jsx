// src/components/Common/Card.jsx
export function Card({
  children,
  title,
  subtitle,
  icon: Icon,
  variant = 'default',
  className = '',
  onClick,
}) {
  const variants = {
    default: 'bg-white border border-gray-200 shadow-sm',
    elevated: 'bg-white shadow-lg',
    bordered: 'bg-white border-2 border-gray-200',
    primary: 'bg-blue-50 border border-blue-200',
    gradient: 'bg-gradient-to-br from-blue-600 to-indigo-600 text-white',
  };

  return (
    <div
      className={`
        rounded-xl overflow-hidden
        transition-all duration-200
        ${variants[variant]}
        ${onClick ? 'cursor-pointer hover:shadow-md' : ''}
        ${className}
      `}
      onClick={onClick}
    >
      {/* Header dengan Icon & Title */}
      {(title || Icon) && (
        <div className={`px-5 py-4 ${variant === 'gradient' ? 'border-b border-white/20' : 'border-b border-gray-100'}`}>
          <div className="flex items-center gap-3">
            {Icon && (
              <div className={`
                p-2 rounded-lg
                ${variant === 'gradient' ? 'bg-white/20' : 'bg-blue-100'}
              `}>
                <Icon size={20} className={variant === 'gradient' ? 'text-white' : 'text-blue-600'} />
              </div>
            )}
            <div>
              {title && (
                <h3 className={`font-semibold ${variant === 'gradient' ? 'text-white' : 'text-gray-800'}`}>
                  {title}
                </h3>
              )}
              {subtitle && (
                <p className={`text-sm ${variant === 'gradient' ? 'text-blue-100' : 'text-gray-500'}`}>
                  {subtitle}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Body */}
      <div className="p-5">
        {children}
      </div>
    </div>
  );
}