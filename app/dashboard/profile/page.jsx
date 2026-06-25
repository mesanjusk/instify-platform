'use client';

import ProfileSettings from '../../../components/dashboard/ProfileSettings';
import ProtectedRoute from '../../../components/common/ProtectedRoute';

export default function ProfilePage() {
  return (
    <ProtectedRoute>
      <ProfileSettings />
    </ProtectedRoute>
  );
}
