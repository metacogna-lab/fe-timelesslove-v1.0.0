import React from 'react';
import { useAuth } from '../../../contexts/AuthContext';
import type { UserRole } from '../../../lib/supabase';

interface RoleGuardProps {
  allowedRoles: UserRole[];
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export function RoleGuard({ allowedRoles, children, fallback }: RoleGuardProps) {
  const { profile } = useAuth();

  if (!profile) return null;

  if (allowedRoles.includes(profile.role)) {
    return <>{children}</>;
  }

  return fallback ? <>{fallback}</> : null;
}
