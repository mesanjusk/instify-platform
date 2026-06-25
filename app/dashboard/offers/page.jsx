'use client';

import ManageOffers from '../../../components/dashboard/ManageOffers';
import ProtectedRoute from '../../../components/common/ProtectedRoute';

export default function OffersPage() {
  return (
    <ProtectedRoute roles={['seller', 'admin', 'superadmin']}>
      <ManageOffers />
    </ProtectedRoute>
  );
}
