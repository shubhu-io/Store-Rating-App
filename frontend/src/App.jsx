import { Routes, Route } from 'react-router-dom';

import Login from './pages/Login';
import Register from './pages/Register';
import Stores from './pages/Stores';
import AdminDashboard from './pages/AdminDashboard';
import AddStore from './pages/AddStore';
import AddUser from './pages/AddUser';
import Users from './pages/Users';
import ChangePassword from './pages/ChangePassword';
import StoresManagement from './pages/StoresManagement';
import StoreOwnerDashboard from './pages/StoreOwnerDashboard';

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      <Route
        path="/stores"
        element={<Stores />}
      />

      <Route
        path="/admin"
        element={<AdminDashboard />}
      />

      <Route
        path="/add-store"
        element={<AddStore />}
      />

      <Route
        path="/add-user"
        element={<AddUser />}
      />

      <Route
        path="/users"
        element={<Users />}
      />

      <Route
        path="/change-password"
        element={<ChangePassword />}
      />

      <Route
        path="/stores-management"
        element={<StoresManagement />}
      />

      <Route
        path="/owner-dashboard"
        element={<StoreOwnerDashboard />}
      />
    </Routes>
  );
}

export default App;