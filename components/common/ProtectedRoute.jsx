'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import { authAPI } from '../../services/api';
import Spinner from './Spinner';

export default function ProtectedRoute({ children, roles }) {
  const { user, logout, updateUser } = useAuth();
  const router = useRouter();
  const [verified, setVerified] = useState(null);

  useEffect(() => {
    if (!user) {
      setVerified(false);
      return;
    }
    authAPI.getMe()
      .then(({ data }) => {
        updateUser(data);
        setVerified(true);
      })
      .catch(() => {
        logout();
        setVerified(false);
      });
  }, []);

  useEffect(() => {
    if (verified === false) router.replace('/login');
    if (verified === true && roles && !roles.includes(user?.role)) {
      router.replace('/dashboard');
    }
  }, [verified, router, roles, user]);

  if (verified === null) return <div className="flex items-center justify-center min-h-screen"><Spinner /></div>;
  if (verified === false) return null;
  if (roles && !roles.includes(user?.role)) return null;
  return children;
}
