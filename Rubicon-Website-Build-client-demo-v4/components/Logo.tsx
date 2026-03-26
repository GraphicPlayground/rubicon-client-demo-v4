import React from 'react';

interface LogoProps {
  color?: 'white' | 'dark';
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ color = 'white', className = '' }) => {
  // Real assets provided by client
  const whiteLogo = "https://rubiconconstruct.com.au/wp-content/uploads/2025/08/Logo-white.png";
  const blackLogo = "https://rubiconconstruct.com.au/wp-content/uploads/2025/08/Logo-black.png";

  return (
    <div className={`relative h-8 md:h-11 w-40 md:w-56 select-none ${className}`}>
      {/* White Logo */}
      <img
        src={whiteLogo}
        alt="Rubicon Design + Construct"
        className={`absolute top-0 left-0 h-full w-auto object-contain transition-opacity duration-500 ease-in-out ${color === 'white' ? 'opacity-100' : 'opacity-0'}`}
      />
      {/* Black Logo */}
      <img
        src={blackLogo}
        alt="Rubicon Design + Construct"
        className={`absolute top-0 left-0 h-full w-auto object-contain transition-opacity duration-500 ease-in-out ${color === 'dark' ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  );
};