'use client';

import { ProductForm } from '../../../../components/dashboard/ManageProducts';
import ProtectedRoute from '../../../../components/common/ProtectedRoute';

export default function NewProductPage() {
  return (
    <ProtectedRoute roles={['seller', 'admin', 'superadmin']}>
      <ProductForm />
    </ProtectedRoute>
  );
}
