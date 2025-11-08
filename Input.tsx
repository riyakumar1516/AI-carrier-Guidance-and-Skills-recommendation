import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

const Input: React.FC<InputProps> = ({ label, ...props }) => {
  return (
    <div className="mb-4">
      <label className="block text-text-secondary dark:text-dark-text-secondary text-sm font-bold mb-2" htmlFor={props.id}>
        {label}
      </label>
      <input
        {...props}
        className="shadow appearance-none border border-border-color dark:border-dark-border-color rounded w-full py-3 px-4 bg-primary dark:bg-dark-primary text-text-primary dark:text-dark-text-primary leading-tight focus:outline-none focus:shadow-outline focus:border-accent dark:focus:border-dark-accent"
      />
    </div>
  );
};

export default Input;