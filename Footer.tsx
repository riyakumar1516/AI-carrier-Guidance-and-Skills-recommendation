import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-secondary dark:bg-dark-secondary mt-12 py-6">
      <div className="container mx-auto px-4 text-center text-text-secondary dark:text-dark-text-secondary">
        <p>&copy; {new Date().getFullYear()} AI Career Compass. All rights reserved.</p>
        <p>Your Personal AI-Powered Career Guide</p>
      </div>
    </footer>
  );
};

export default Footer;