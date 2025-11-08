import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Compass, Shield } from 'lucide-react';
import ThemeToggleButton from './ThemeToggleButton';

const Header: React.FC = () => {
  const { isAuthenticated, logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="bg-secondary dark:bg-dark-secondary shadow-md">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 text-xl font-bold text-accent dark:text-dark-accent hover:opacity-80 transition-opacity">
            <Compass />
            <span>AI Career Compass</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" className="text-text-primary dark:text-dark-text-primary hover:text-accent dark:hover:text-dark-accent transition-colors">Dashboard</Link>
                <Link to="/profile" className="text-text-primary dark:text-dark-text-primary hover:text-accent dark:hover:text-dark-accent transition-colors">Profile</Link>
                {user?.isAdmin && (
                    <Link to="/admin" className="flex items-center gap-1 text-text-primary dark:text-dark-text-primary hover:text-accent dark:hover:text-dark-accent transition-colors">
                        <Shield size={16} /> Admin
                    </Link>
                )}
                <span className="text-text-secondary dark:text-dark-text-secondary">|</span>
                <span className="text-text-primary dark:text-dark-text-primary">Welcome, {user?.name}</span>
                <button onClick={handleLogout} className="bg-accent dark:bg-dark-accent text-white px-4 py-2 rounded-md hover:bg-opacity-80 transition-all duration-300">Logout</button>
                <ThemeToggleButton />
              </>
            ) : (
              <>
                <Link to="/login" className="text-text-primary dark:text-dark-text-primary hover:text-accent dark:hover:text-dark-accent transition-colors">Login</Link>
                <Link to="/signup" className="bg-accent dark:bg-dark-accent text-white px-4 py-2 rounded-md hover:bg-opacity-80 transition-all duration-300">Sign Up</Link>
                <ThemeToggleButton />
              </>
            )}
          </nav>
           {/* Mobile Menu can be added here if needed */}
        </div>
      </div>
    </header>
  );
};

export default Header;