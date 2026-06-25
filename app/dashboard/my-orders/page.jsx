'use client';

import MyOrders from '../../../components/dashboard/MyOrders';
import ProtectedRoute from '../../../components/common/ProtectedRoute';

export default function MyOrdersPage() {
  return (
    <ProtectedRoute>
      <MyOrders />
    </ProtectedRoute>
  );
}
