import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'color' | 'white';
  showText?: boolean;
}

export function Logo({ size = 'md', variant = 'color', showText = true }: LogoProps) {
  const sizeClasses = {
    sm: 'w-8 h-8 text-lg',
    md: 'w-12 h-12 text-2xl',
    lg: 'w-20 h-20 text-4xl',
  };

  const textColor = variant === 'color' ? 'text-[#2B2B2B]' : 'text-white';

  return (
    <div className={`flex items-center gap-2`}>
      <img
        src="./assets/logo.png"
        alt="AfriGo Logo"
        className={sizeClasses[size]}
      />
      {showText && (
        <span className={`font-bold tracking-tight ${textColor}`}>
          AfriGo
        </span>
      )}
    </div>
  );
}
