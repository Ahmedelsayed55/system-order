import React from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Login from "./PublicPage/Login";
import Register from "./PublicPage/Register";
import UserLayout from "./LayoutPage/UserLayout";
import UserCreateOrder from "./UserPage/UserCreateOrder";
import UserShowOrder from "./UserPage/UserShowOrder";
import UserProfile from "./UserPage/UserProfile";
import AdminLayout from "./LayoutPage/AdminLayout";
import AdminDashboard from "./AdminPage/AdminDashboard";
import AdminOrder from "./AdminPage/AdminOrder";
import AdminState from "./AdminPage/AdminState";
import AdminUsers from "./AdminPage/AdminUsers";

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          {/* User layout */}
          <Route path="/" element={<UserLayout />}>
            <Route index element={<UserCreateOrder />} />
            <Route path="order" element={<UserShowOrder />} />
            <Route path="profile" element={<UserProfile />} />
          </Route>
          {/* Admin layout */}
          <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="order" element={<AdminOrder />} />
            <Route path="state" element={<AdminState />} />
            <Route path="users" element={<AdminUsers />} />
          </Route>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
