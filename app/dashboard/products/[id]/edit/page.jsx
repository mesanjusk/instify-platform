'use client';

import { useParams } from 'next/navigation';
import { ProductForm } from '../../../../../components/dashboard/ManageProducts';
import ProtectedRoute from '../../../../../components/common/ProtectedRoute';

export default function EditProductPage() {
  const { id } = useParams();
  return (
    <ProtectedRoute roles={['seller', 'admin', 'superadmin']}>
      <ProductForm editId={id} />
    </ProtectedRoute>
  );
}
