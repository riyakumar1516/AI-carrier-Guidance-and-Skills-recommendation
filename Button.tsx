import React from 'react';
import Spinner from './Spinner';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  isLoading?: boolean;
}

const Button: React.FC<ButtonProps> = ({ children, isLoading = false, ...props }) => {
  return (
    <button
      {...props}
      disabled={isLoading || props.disabled}
      className={`w-full flex justify-center items-center bg-accent dark:bg-dark-accent text-white font-bold py-3 px-4 rounded-md focus:outline-none focus:shadow-outline transition-all duration-300 ${isLoading ? 'opacity-50 cursor-not-allowed' : 'hover:bg-opacity-80'}`}
    >
      {isLoading ? <Spinner /> : children}
    </button>
  );
};

export default Button;