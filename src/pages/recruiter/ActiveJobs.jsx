import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit2, Trash2, Users, Eye } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { formatDate, formatSalary } from '../../lib/format';
import Modal from '../../components/ui/Modal';

export default function ActiveJobs() {
  const jobs = useStore((s) => s.jobs);
  const deleteJob = useStore((s) => s.deleteJob);
  const pushToast = useStore((s) => s.pushToast);
  const [toDelete, setToDelete] = useState(null);

  return (
    <div className="p-6 md:p-8">
      <header className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-3xl font-extrabold font-headline">Active Jobs</h1>
          <p className="text-sm text-ink/60">{jobs.length} open position{jobs.length !== 1 && 's'}</p>
        </div>
        <Link to="/recruiter/jobs/new" className="px-5 py-2 bg-ink text-paper rounded-lg font-bold text-sm flex items-center gap-2">
          <Plus size={14} /> Post New Job
        </Link>
      </header>

      <div className="bg-white rounded-xl border border-ink/10 overflow-hidden">
        <table className="w-full">
          <thead className="bg-paper">
            <tr>
              <Th>Title</Th>
              <Th>Location</Th>
              <Th>Compensation</Th>
              <Th>Applicants</Th>
              <Th>Closes</Th>
              <Th>Actions</Th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ink/10">
            {jobs.map((j) => (
              <tr key={j.id} className="hover:bg-paper">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <img src={j.companyLogo} alt="" className="w-8 h-8 rounded" />
                    <div>
                      <p className="font-bold text-sm">{j.title}</p>
                      <p className="text-xs text-ink/40">{j.field} · {j.experience}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-sm">{j.location}</td>
                <td className="px-4 py-3 text-xs font-bold">{formatSalary(j)}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1 text-sm"><Users size={12} className="text-ink/40" /> {j.applicantCount}</div>
                </td>
                <td className="px-4 py-3 text-xs text-ink/60">{formatDate(j.deadline)}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1">
                    <Link to={`/job/${j.id}`} className="p-2 rounded hover:bg-white text-ink/40" title="Preview"><Eye size={14} /></Link>
                    <Link to={`/recruiter/jobs/${j.id}/edit`} className="p-2 rounded hover:bg-white text-ink/40" title="Edit"><Edit2 size={14} /></Link>
                    <button onClick={() => setToDelete(j)} className="p-2 rounded hover:bg-red-100 text-red-600" title="Delete"><Trash2 size={14} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal open={!!toDelete} onClose={() => setToDelete(null)} size="sm" title="Delete job?"
        footer={
          <div className="flex justify-end gap-2">
            <button onClick={() => setToDelete(null)} className="px-4 py-2 text-sm font-bold text-ink/60">Cancel</button>
            <button onClick={() => { deleteJob(toDelete.id); pushToast({ variant: 'info', message: 'Job deleted' }); setToDelete(null); }}
              className="px-5 py-2 bg-red-500 text-white rounded-lg text-sm font-bold">Delete</button>
          </div>}
      >
        <p className="text-sm text-ink/60">Delete <span className="font-bold text-ink">{toDelete?.title}</span>? This will archive all applicants tied to this job. This can't be undone.</p>
      </Modal>
    </div>
  );
}
function Th({ children }) { return <th className="px-4 py-3 text-left text-[10px] font-black uppercase tracking-widest text-ink/40">{children}</th>; }
