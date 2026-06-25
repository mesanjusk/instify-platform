'use client';

import Quotations from '../../../components/dashboard/Quotations';
import ProtectedRoute from '../../../components/common/ProtectedRoute';

export default function QuotationsPage() {
  return (
    <ProtectedRoute>
      <Quotations />
    </ProtectedRoute>
  );
}
