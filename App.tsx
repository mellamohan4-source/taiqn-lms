/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import FloatingWhatsApp from './components/ui/FloatingWhatsApp';

import Home from './pages/public/Home';
import Courses from './pages/public/Courses';
import About from './pages/public/About';
import Admissions from './pages/public/Admissions';
import Contact from './pages/public/Contact';
import Success from './pages/public/Success';

import PortalLayout from './components/layout/PortalLayout';
import Dashboard from './pages/portal/Dashboard';
import CoursePlayer from './pages/portal/CoursePlayer';
import FeePortal from './pages/portal/FeePortal';
import Internship from './pages/portal/Internship';

import AdminDashboard from './pages/admin/AdminDashboard';
import Login from './pages/auth/Login';

import { ProtectedRoute, AdminRoute } from './components/auth/ProtectedRoute';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col font-sans">
        <Routes>
          {/* Public Landing & Login */}
          <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
          <Route path="/login" element={<Login />} />
          <Route path="/courses" element={<PublicLayout><Courses /></PublicLayout>} />
          <Route path="/about" element={<PublicLayout><About /></PublicLayout>} />
          <Route path="/contact" element={<PublicLayout><Contact /></PublicLayout>} />
          <Route path="/admissions" element={<PublicLayout><Admissions /></PublicLayout>} />
          <Route path="/success" element={<PublicLayout><Success /></PublicLayout>} />

          {/* Protected Routes Block */}
          <Route element={<ProtectedRoute />}>
            {/* Student Portal Routes */}
            <Route path="/portal" element={<PortalLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="course/:id" element={<CoursePlayer />} />
              <Route path="fees" element={<FeePortal />} />
              <Route path="internship" element={<Internship />} />
            </Route>
            
            {/* Admin Routes */}
            <Route element={<AdminRoute />}>
              <Route path="/admin" element={<AdminDashboard />} />
            </Route>
          </Route>

          {/* Backward compatibility for /home link in Navbar */}
          <Route path="/home" element={<Navigate to="/" replace />} />

          {/* Catch-all route to prevent 404s on unknown URLs */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <FloatingWhatsApp />
      </div>
    </Router>
  );
}

function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="flex-grow pt-20">
        {children}
      </main>
      <Footer />
    </>
  );
}
