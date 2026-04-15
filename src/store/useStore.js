import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { SEED_JOBS, SEED_APPLICATIONS, SEED_CANDIDATES, SEED_NOTIFICATIONS, DEFAULT_PROFILE, SEED_TEAM, SUBSCRIPTION } from '../data/seed';

let toastId = 0;

export const useStore = create(
  persist(
    (set, get) => ({
      // Auth
      user: { id: 'u-1', name: 'Elena Rodriguez', email: 'elena.rod@career.design', role: 'candidate', avatar: 'https://i.pravatar.cc/200?u=elena' },
      isAuthed: true,
      setUser: (u) => set({ user: u, isAuthed: !!u }),
      logout: () => set({ user: null, isAuthed: false }),
      switchRole: (role) => set((s) => ({ user: { ...s.user, role } })),

      // Jobs
      jobs: SEED_JOBS,
      addJob: (job) => set((s) => ({ jobs: [{ ...job, id: `job-${Date.now()}` }, ...s.jobs] })),
      updateJob: (id, patch) => set((s) => ({ jobs: s.jobs.map((j) => (j.id === id ? { ...j, ...patch } : j)) })),
      deleteJob: (id) => set((s) => ({ jobs: s.jobs.filter((j) => j.id !== id) })),

      // Saved
      savedJobIds: [],
      toggleSaved: (jobId) => set((s) => ({
        savedJobIds: s.savedJobIds.includes(jobId)
          ? s.savedJobIds.filter((id) => id !== jobId)
          : [...s.savedJobIds, jobId]
      })),

      // Applications
      applications: SEED_APPLICATIONS,
      addApplication: (app) => set((s) => ({
        applications: [{
          id: `app-${Date.now()}`,
          status: 'submitted',
          step: 1,
          totalSteps: 5,
          appliedAt: new Date().toISOString().slice(0, 10),
          lastUpdate: new Date().toISOString().slice(0, 10),
          timeline: [{ date: new Date().toISOString().slice(0, 10), event: 'Application submitted', type: 'submitted' }],
          ...app
        }, ...s.applications]
      })),
      updateApplication: (id, patch) => set((s) => ({
        applications: s.applications.map((a) => (a.id === id ? { ...a, ...patch, lastUpdate: new Date().toISOString().slice(0, 10) } : a))
      })),
      withdrawApplication: (id) => set((s) => ({ applications: s.applications.filter((a) => a.id !== id) })),

      // Candidates (recruiter-side)
      candidates: SEED_CANDIDATES,
      updateCandidateStage: (id, stage) => set((s) => ({
        candidates: s.candidates.map((c) => (c.id === id ? { ...c, stage } : c))
      })),
      updateCandidateNotes: (id, notes) => set((s) => ({
        candidates: s.candidates.map((c) => (c.id === id ? { ...c, notes } : c))
      })),

      // Notifications
      notifications: SEED_NOTIFICATIONS,
      markNotificationRead: (id) => set((s) => ({
        notifications: s.notifications.map((n) => (n.id === id ? { ...n, read: true } : n))
      })),
      markAllNotificationsRead: () => set((s) => ({ notifications: s.notifications.map((n) => ({ ...n, read: true })) })),
      pushNotification: (n) => set((s) => ({
        notifications: [{ id: `n-${Date.now()}`, at: new Date().toISOString(), read: false, ...n }, ...s.notifications]
      })),

      // Profile
      profile: DEFAULT_PROFILE,
      updateProfile: (patch) => set((s) => ({ profile: { ...s.profile, ...patch } })),
      addSkill: (skill) => set((s) => s.profile.skills.includes(skill) ? s : ({ profile: { ...s.profile, skills: [...s.profile.skills, skill] } })),
      removeSkill: (skill) => set((s) => ({ profile: { ...s.profile, skills: s.profile.skills.filter((x) => x !== skill) } })),
      addLink: (link) => set((s) => ({ profile: { ...s.profile, links: [...s.profile.links, { ...link, id: `l-${Date.now()}` }] } })),
      removeLink: (id) => set((s) => ({ profile: { ...s.profile, links: s.profile.links.filter((l) => l.id !== id) } })),
      addExperience: (exp) => set((s) => ({ profile: { ...s.profile, experience: [{ ...exp, id: `e-${Date.now()}` }, ...s.profile.experience] } })),
      removeExperience: (id) => set((s) => ({ profile: { ...s.profile, experience: s.profile.experience.filter((e) => e.id !== id) } })),

      // Org / Team
      team: SEED_TEAM,
      inviteTeam: (member) => set((s) => ({ team: [...s.team, { id: `t-${Date.now()}`, role: 'Recruiter', lastActive: 'Invite pending', avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(member.name)}`, ...member }] })),
      removeTeam: (id) => set((s) => ({ team: s.team.filter((t) => t.id !== id) })),
      updateTeamRole: (id, role) => set((s) => ({ team: s.team.map((t) => (t.id === id ? { ...t, role } : t)) })),

      subscription: SUBSCRIPTION,
      setSubscription: (sub) => set({ subscription: sub }),

      branding: {
        portalName: 'SmartApply',
        primaryColor: '#0040a1',
        accentColor: '#5400cc',
        logoUrl: '',
        customDomain: ''
      },
      updateBranding: (patch) => set((s) => ({ branding: { ...s.branding, ...patch } })),

      // Toasts (not persisted)
      toasts: [],
      pushToast: (toast) => {
        const id = ++toastId;
        set((s) => ({ toasts: [...s.toasts, { id, variant: 'info', ...toast }] }));
        setTimeout(() => {
          set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) }));
        }, toast.duration ?? 3500);
      },
      dismissToast: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
    }),
    {
      name: 'smartapply:v1',
      partialize: (s) => ({
        user: s.user,
        isAuthed: s.isAuthed,
        jobs: s.jobs,
        savedJobIds: s.savedJobIds,
        applications: s.applications,
        candidates: s.candidates,
        notifications: s.notifications,
        profile: s.profile,
        team: s.team,
        subscription: s.subscription,
        branding: s.branding,
      })
    }
  )
);

export const selectJobById = (id) => (s) => s.jobs.find((j) => j.id === id);
export const selectApplicationByJob = (jobId) => (s) => s.applications.find((a) => a.jobId === jobId);
