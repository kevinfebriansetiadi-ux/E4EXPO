import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import JobDetail from './pages/JobDetail';
import Applications from './pages/Applications';
import ApplicationDetail from './pages/ApplicationDetail';
import Profile from './pages/Profile';
import SavedJobs from './pages/SavedJobs';
import Notifications from './pages/Notifications';
import Settings from './pages/Settings';
import Billing from './pages/Billing';
import Resources from './pages/Resources';
import NotFound from './pages/NotFound';
import { Login, Signup, Onboarding } from './pages/Auth';
import RecruiterDashboard from './pages/RecruiterDashboard';
import Pipeline from './pages/recruiter/Pipeline';
import CandidateDetail from './pages/recruiter/CandidateDetail';
import JobEditor from './pages/recruiter/JobEditor';
import Analytics from './pages/recruiter/Analytics';
import ActiveJobs from './pages/recruiter/ActiveJobs';
import TalentPool from './pages/recruiter/TalentPool';
import Team from './pages/org/Team';
import Branding from './pages/org/Branding';
import Subscription from './pages/org/Subscription';
import OrgSettings from './pages/org/OrgSettings';

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          {/* Candidate */}
          <Route path="/" element={<Home />} />
          <Route path="/job/:id" element={<JobDetail />} />
          <Route path="/applications" element={<Applications />} />
          <Route path="/applications/:id" element={<ApplicationDetail />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/saved" element={<SavedJobs />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/billing" element={<Billing />} />
          <Route path="/resources" element={<Resources />} />

          {/* Auth */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/onboarding" element={<Onboarding />} />

          {/* Recruiter */}
          <Route path="/recruiter" element={<RecruiterDashboard />} />
          <Route path="/recruiter/pipeline" element={<Pipeline />} />
          <Route path="/recruiter/jobs" element={<ActiveJobs />} />
          <Route path="/recruiter/jobs/new" element={<JobEditor />} />
          <Route path="/recruiter/jobs/:id/edit" element={<JobEditor />} />
          <Route path="/recruiter/candidates/:id" element={<CandidateDetail />} />
          <Route path="/recruiter/talent-pool" element={<TalentPool />} />
          <Route path="/recruiter/analytics" element={<Analytics />} />

          {/* Org */}
          <Route path="/org/team" element={<Team />} />
          <Route path="/org/branding" element={<Branding />} />
          <Route path="/org/billing" element={<Subscription />} />
          <Route path="/org/settings" element={<OrgSettings />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </Router>
  );
}
