'use client';

import { ProductList } from '../../../components/dashboard/ManageProducts';
import ProtectedRoute from '../../../components/common/ProtectedRoute';

export default function ProductsPage() {
  return (
    <ProtectedRoute roles={['seller', 'admin', 'superadmin']}>
      <ProductList />
    </ProtectedRoute>
  );
}
