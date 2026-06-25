'use client';

import AdminUsers from '../../../../components/dashboard/AdminUsers';
import ProtectedRoute from '../../../../components/common/ProtectedRoute';

export default function AdminUsersPage() {
  return (
    <ProtectedRoute roles={['admin', 'superadmin']}>
      <AdminUsers />
    </ProtectedRoute>
  );
}
