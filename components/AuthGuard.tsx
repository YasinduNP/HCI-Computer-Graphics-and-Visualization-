import type { ReactNode } from 'react';
import { useAuthStore } from '@/stores/useAuthStore';
import  LoginPage  from '@/app/login-page/page';

interface AuthGuardProps {
  children: ReactNode;
}

export const AuthGuard = ({ children }: AuthGuardProps) => {
  const isAuthenticated: boolean = useAuthStore((state: { isAuthenticated: boolean }) => state.isAuthenticated);
  
  if (!isAuthenticated) {
    return <LoginPage />;
  }
  
  return <>{children}</>;
};