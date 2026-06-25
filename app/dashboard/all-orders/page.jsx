'use client';

import ManageOrders from '../../../components/dashboard/ManageOrders';
import ProtectedRoute from '../../../components/common/ProtectedRoute';

export default function AllOrdersPage() {
  return (
    <ProtectedRoute roles={['admin', 'superadmin']}>
      <ManageOrders />
    </ProtectedRoute>
  );
}
