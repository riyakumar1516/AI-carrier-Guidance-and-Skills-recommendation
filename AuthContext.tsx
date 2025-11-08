import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { User } from '../types';

interface AuthContextType {
  isAuthenticated: boolean;
  user: User | null;
  login: (email: string, pass: string) => Promise<boolean>;
  signup: (name: string, email: string, pass: string) => Promise<boolean>;
  logout: () => void;
  updateUser: (updatedUser: User) => void;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('loggedInUser');
      if (storedUser) {
        const parsedUser = JSON.parse(storedUser);
        setUser(parsedUser);
        setIsAuthenticated(true);
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
      localStorage.removeItem('loggedInUser');
    }
  }, []);

  const login = async (email: string, pass: string): Promise<boolean> => {
    const users: User[] = JSON.parse(localStorage.getItem('users') || '[]');
    const foundUser = users.find(u => u.email === email && u.password === pass);
    if (foundUser) {
      const userToStore = { ...foundUser };
      delete userToStore.password;
      localStorage.setItem('loggedInUser', JSON.stringify(userToStore));
      setUser(userToStore);
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const signup = async (name: string, email: string, pass: string): Promise<boolean> => {
    let users: User[] = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.some(u => u.email === email)) {
      return false; // User already exists
    }
    const newUser: User = {
      id: new Date().toISOString(),
      name,
      email,
      password: pass,
      currentRole: 'Not Specified',
      skills: [],
      isAdmin: email === 'admin@admin.com', // Assign admin role
    };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    // Automatically log in after signup
    const userToStore = { ...newUser };
    delete userToStore.password;
    localStorage.setItem('loggedInUser', JSON.stringify(userToStore));
    setUser(userToStore);
    setIsAuthenticated(true);

    return true;
  };

  const logout = () => {
    localStorage.removeItem('loggedInUser');
    setUser(null);
    setIsAuthenticated(false);
  };

  const updateUser = (updatedUser: User) => {
    setUser(updatedUser);
    localStorage.setItem('loggedInUser', JSON.stringify(updatedUser));

    // Also update the master user list
    let users: User[] = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex(u => u.id === updatedUser.id);
    if(userIndex !== -1) {
        // Preserve password and admin status from original record
        const originalUser = users[userIndex];
        users[userIndex] = { 
            ...originalUser, 
            name: updatedUser.name,
            currentRole: updatedUser.currentRole,
            skills: updatedUser.skills,
        };
        localStorage.setItem('users', JSON.stringify(users));
    }
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, signup, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};