import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost';
  children: React.ReactNode;
}

export function Button({ variant = 'primary', children, className = '', ...props }: ButtonProps) {
  const baseStyles = "px-6 py-3 font-orbitron text-sm font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer flex items-center justify-center gap-2";
  
  const variants = {
    primary: "bg-[#FF2020] text-white hover:bg-[#8B0000] glow-red",
    outline: "bg-transparent border border-[#FF2020] text-[#FF2020] hover:bg-[#FF2020] hover:text-white cyber-border",
    ghost: "bg-transparent text-[#777777] hover:text-white hover:bg-[#111111]"
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
