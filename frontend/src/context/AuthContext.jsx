import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockUsers } from '../mock';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Verificar se há usuário logado no localStorage
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = (email, userType = 'user') => {
    // Mock login
    const existingUser = mockUsers.find(u => u.email === email);
    const userData = existingUser || {
      id: Date.now().toString(),
      name: email.split('@')[0],
      email,
      type: userType,
      isPremium: false,
      avatar: `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 70)}`
    };
    setUser(userData);
    localStorage.setItem('currentUser', JSON.stringify(userData));
    return userData;
  };

  const loginWithGoogle = (userType = 'user') => {
    // Mock Google login
    const userData = {
      id: Date.now().toString(),
      name: 'Usuário Google',
      email: 'usuario@gmail.com',
      type: userType,
      isPremium: false,
      avatar: `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 70)}`
    };
    setUser(userData);
    localStorage.setItem('currentUser', JSON.stringify(userData));
    return userData;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('currentUser');
  };

  const upgradeToPremium = () => {
    const updatedUser = { ...user, isPremium: true };
    setUser(updatedUser);
    localStorage.setItem('currentUser', JSON.stringify(updatedUser));
  };

  const value = {
    user,
    loading,
    login,
    loginWithGoogle,
    logout,
    upgradeToPremium,
    isArtist: user?.type === 'artist',
    isPremium: user?.isPremium
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};