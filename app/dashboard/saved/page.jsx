'use client';

import SavedProducts from '../../../components/dashboard/SavedProducts';
import ProtectedRoute from '../../../components/common/ProtectedRoute';

export default function SavedPage() {
  return (
    <ProtectedRoute>
      <SavedProducts />
    </ProtectedRoute>
  );
}
