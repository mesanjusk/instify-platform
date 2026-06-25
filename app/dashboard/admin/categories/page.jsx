'use client';

import ManageCategories from '../../../../components/dashboard/ManageCategories';
import ProtectedRoute from '../../../../components/common/ProtectedRoute';

export default function AdminCategoriesPage() {
  return (
    <ProtectedRoute roles={['admin', 'superadmin']}>
      <ManageCategories />
    </ProtectedRoute>
  );
}
