'use client';

import Inquiries from '../../../components/dashboard/Inquiries';
import ProtectedRoute from '../../../components/common/ProtectedRoute';

export default function InquiriesPage() {
  return (
    <ProtectedRoute roles={['seller', 'admin', 'superadmin']}>
      <Inquiries />
    </ProtectedRoute>
  );
}
