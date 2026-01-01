// User ID/color generation hook
import { useMemo } from 'react';

const useUserIdentity = () => {
  const userId = useMemo(() => {
    // Generate or retrieve user ID
    let id = localStorage.getItem('userId');
    if (!id) {
      id = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      localStorage.setItem('userId', id);
    }
    return id;
  }, []);

  const userColor = useMemo(() => {
    // Generate consistent color based on user ID
    const colors = [
      '#6366f1', '#8b5cf6', '#ec4899', '#f43f5e',
      '#ef4444', '#f59e0b', '#10b981', '#06b6d4',
    ];
    const index = userId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return colors[index % colors.length];
  }, [userId]);

  const userName = useMemo(() => {
    // Generate or retrieve user name
    let name = localStorage.getItem('userName');
    if (!name) {
      name = `User ${userId.slice(-6)}`;
      localStorage.setItem('userName', name);
    }
    return name;
  }, [userId]);

  return { userId, userColor, userName };
};

export default useUserIdentity;

