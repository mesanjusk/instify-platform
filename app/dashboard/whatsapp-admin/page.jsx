'use client';

import WhatsAppAdmin from '../../../components/dashboard/WhatsAppAdmin';
import ProtectedRoute from '../../../components/common/ProtectedRoute';

export default function WhatsAppAdminPage() {
  return (
    <ProtectedRoute roles={['admin', 'superadmin']}>
      <WhatsAppAdmin />
    </ProtectedRoute>
  );
}
