'use client';

import AdminBulk from '../../../components/dashboard/AdminBulk';
import ProtectedRoute from '../../../components/common/ProtectedRoute';

export default function BulkImportPage() {
  return (
    <ProtectedRoute roles={['admin', 'superadmin']}>
      <AdminBulk />
    </ProtectedRoute>
  );
}
