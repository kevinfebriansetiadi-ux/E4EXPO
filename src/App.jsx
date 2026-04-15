import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import JobDetail from './pages/JobDetail';
import Applications from './pages/Applications';
import Profile from './pages/Profile';
import RecruiterDashboard from './pages/RecruiterDashboard';

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/job/:id" element={<JobDetail />} />
          <Route path="/applications" element={<Applications />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/recruiter" element={<RecruiterDashboard />} />
        </Routes>
      </Layout>
    </Router>
  );
}
