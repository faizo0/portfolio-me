import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export function Card({ children, className = '' }: CardProps) {
  return (
    <div className={`bg-[#111111]/80 backdrop-blur-md border border-[#777777]/30 p-6 cyber-border transition-all duration-300 hover:border-[#FF2020] ${className}`}>
      {children}
    </div>
  );
}
