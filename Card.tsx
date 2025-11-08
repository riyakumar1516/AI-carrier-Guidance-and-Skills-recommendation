import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> = ({ children, className = '' }) => {
  return (
    <div className={`bg-secondary dark:bg-dark-secondary p-6 rounded-lg shadow-lg border border-border-color dark:border-dark-border-color hover:border-accent dark:hover:border-dark-accent transition-all duration-300 ${className}`}>
      {children}
    </div>
  );
};

export default Card;