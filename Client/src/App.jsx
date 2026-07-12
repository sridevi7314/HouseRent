import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import HomePage from './pages/HomePage';
import PropertiesPage from './pages/PropertiesPage';
import PropertyFormPage from './pages/PropertyFormPage';
import PropertyDetailsPage from './pages/PropertyDetailsPage';
import BookPropertyPage from './pages/BookPropertyPage';
import BookingsPage from './pages/BookingsPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import OwnerDashboardPage from './pages/OwnerDashboardPage';
import TenantDashboardPage from './pages/TenantDashboardPage';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/admin" element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboardPage /></ProtectedRoute>} />
          <Route path="/owner" element={<ProtectedRoute allowedRoles={['owner']}><OwnerDashboardPage /></ProtectedRoute>} />
          <Route path="/tenant" element={<ProtectedRoute allowedRoles={['tenant']}><TenantDashboardPage /></ProtectedRoute>} />
          <Route path="/properties" element={<PropertiesPage />} />
          <Route path="/properties/new" element={<ProtectedRoute allowedRoles={['owner', 'admin']}><PropertyFormPage /></ProtectedRoute>} />
          <Route path="/properties/edit/:id" element={<ProtectedRoute allowedRoles={['owner', 'admin']}><PropertyFormPage /></ProtectedRoute>} />
          <Route path="/properties/:id" element={<PropertyDetailsPage />} />
          <Route path="/properties/:id/book" element={<ProtectedRoute allowedRoles={['tenant']}><BookPropertyPage /></ProtectedRoute>} />
          <Route path="/bookings" element={<ProtectedRoute><BookingsPage /></ProtectedRoute>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
