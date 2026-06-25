'use client';

import DesignLibrary from '../../../components/dashboard/DesignLibrary';
import ProtectedRoute from '../../../components/common/ProtectedRoute';

export default function DesignsPage() {
  return (
    <ProtectedRoute>
      <DesignLibrary />
    </ProtectedRoute>
  );
}
