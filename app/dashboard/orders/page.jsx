'use client';

import ManageOrders from '../../../components/dashboard/ManageOrders';
import ProtectedRoute from '../../../components/common/ProtectedRoute';

export default function OrdersPage() {
  return (
    <ProtectedRoute roles={['seller', 'admin', 'superadmin']}>
      <ManageOrders />
    </ProtectedRoute>
  );
}
