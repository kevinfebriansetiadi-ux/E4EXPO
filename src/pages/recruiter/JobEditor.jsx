import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Plus, X, Sparkles, Eye } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { FIELDS, EXPERIENCE_LEVELS, WORK_TYPES, EMPLOYMENT_TYPES, JOB_CATEGORIES } from '../../data/seed';

export default function JobEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const jobs = useStore((s) => s.jobs);
  const addJob = useStore((s) => s.addJob);
  const updateJob = useStore((s) => s.updateJob);
  const pushToast = useStore((s) => s.pushToast);

  const existing = id ? jobs.find((j) => j.id === id) : null;
  const isEdit = !!existing;

  const [form, setForm] = useState(existing || {
    title: '', company: 'Acme Corp', location: '', workType: 'Remote', employmentType: 'Full-time',
    category: 'Corporate', field: 'Technology', experience: 'Mid',
    salaryMin: 0, salaryMax: 0, currency: 'USD',
    deadline: '', description: '', requirements: [''], benefits: [''], skills: [''],
    applicantCount: 0, companyLogo: 'https://ui-avatars.com/api/?name=A&background=0040a1&color=fff',
    accent: 'primary', postedAt: new Date().toISOString().slice(0, 10)
  });
  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const updateArray = (key, idx, value) => setForm((f) => ({ ...f, [key]: f[key].map((x, i) => i === idx ? value : x) }));
  const addArrayItem = (key) => setForm((f) => ({ ...f, [key]: [...f[key], ''] }));
  const removeArrayItem = (key, idx) => setForm((f) => ({ ...f, [key]: f[key].filter((_, i) => i !== idx) }));

  const save = (publish = true) => {
    const clean = {
      ...form,
      requirements: form.requirements.filter(Boolean),
      benefits: form.benefits.filter(Boolean),
      skills: form.skills.filter(Boolean),
      salaryMin: Number(form.salaryMin) || 0,
      salaryMax: Number(form.salaryMax) || 0
    };
    if (isEdit) {
      updateJob(id, clean);
      pushToast({ variant: 'success', message: 'Job updated' });
    } else {
      addJob(clean);
      pushToast({ variant: 'success', message: publish ? 'Job published!' : 'Draft saved' });
    }
    navigate('/recruiter/jobs');
  };

  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto">
      <Link to="/recruiter/jobs" className="inline-flex items-center gap-1 text-ink/60 hover:text-ink mb-4 text-sm font-medium">
        <ArrowLeft size={16} /> Back to jobs
      </Link>

      <header className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-3xl font-extrabold font-headline">{isEdit ? 'Edit Job' : 'Post a New Job'}</h1>
          <p className="text-sm text-ink/60">{isEdit ? 'Changes apply immediately to applicants.' : 'Create a listing. You can save as draft or publish.'}</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => pushToast({ message: 'Preview opens here' })} className="px-4 py-2 rounded-lg border border-ink/10 text-sm font-bold flex items-center gap-1"><Eye size={14} /> Preview</button>
          <button onClick={() => save(false)} className="px-4 py-2 rounded-lg border border-ink/10 text-sm font-bold">Save Draft</button>
          <button onClick={() => save(true)} className="px-5 py-2 rounded-lg bg-ink text-paper text-sm font-bold">{isEdit ? 'Save' : 'Publish'}</button>
        </div>
      </header>

      <div className="space-y-5">
        <Panel title="Basics">
          <Field label="Job title">
            <input value={form.title} onChange={(e) => update('title', e.target.value)} className="input" placeholder="e.g., Senior Product Designer" />
          </Field>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="Company"><input value={form.company} onChange={(e) => update('company', e.target.value)} className="input" /></Field>
            <Field label="Location"><input value={form.location} onChange={(e) => update('location', e.target.value)} className="input" placeholder="City, Country" /></Field>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Select label="Category" value={form.category} onChange={(v) => update('category', v)} options={JOB_CATEGORIES} />
            <Select label="Field" value={form.field} onChange={(v) => update('field', v)} options={FIELDS} />
            <Select label="Level" value={form.experience} onChange={(v) => update('experience', v)} options={EXPERIENCE_LEVELS} />
            <Select label="Work" value={form.workType} onChange={(v) => update('workType', v)} options={WORK_TYPES} />
          </div>
          <Select label="Employment" value={form.employmentType} onChange={(v) => update('employmentType', v)} options={EMPLOYMENT_TYPES} />
        </Panel>

        <Panel title="Compensation">
          <div className="grid grid-cols-3 gap-4">
            <Field label="Currency"><input value={form.currency} onChange={(e) => update('currency', e.target.value)} className="input" /></Field>
            <Field label="Min"><input type="number" value={form.salaryMin} onChange={(e) => update('salaryMin', e.target.value)} className="input" /></Field>
            <Field label="Max"><input type="number" value={form.salaryMax} onChange={(e) => update('salaryMax', e.target.value)} className="input" /></Field>
          </div>
          <Field label="Deadline"><input type="date" value={form.deadline} onChange={(e) => update('deadline', e.target.value)} className="input" /></Field>
        </Panel>

        <Panel title="Description" extras={<button onClick={() => pushToast({ variant: 'info', message: 'AI expanded your draft' })} className="text-xs font-bold text-violet flex items-center gap-1"><Sparkles size={12} /> Enhance with AI</button>}>
          <textarea value={form.description} onChange={(e) => update('description', e.target.value)} rows={6} className="input" placeholder="What will this person work on? Why is the role compelling?" />
        </Panel>

        <Panel title="Requirements">
          <RepeatingInputs items={form.requirements} label="Requirement" update={(i, v) => updateArray('requirements', i, v)} add={() => addArrayItem('requirements')} remove={(i) => removeArrayItem('requirements', i)} />
        </Panel>
        <Panel title="Skills">
          <RepeatingInputs items={form.skills} label="Skill" update={(i, v) => updateArray('skills', i, v)} add={() => addArrayItem('skills')} remove={(i) => removeArrayItem('skills', i)} />
        </Panel>
        <Panel title="Benefits">
          <RepeatingInputs items={form.benefits} label="Benefit" update={(i, v) => updateArray('benefits', i, v)} add={() => addArrayItem('benefits')} remove={(i) => removeArrayItem('benefits', i)} />
        </Panel>
      </div>
      <style>{`.input{width:100%;background:var(--color-surface-container-low);border-radius:.5rem;padding:.6rem .9rem;outline:none;font-size:.9rem}.input:focus{box-shadow:0 0 0 2px var(--color-primary)}`}</style>
    </div>
  );
}

function Panel({ title, extras, children }) {
  return (
    <section className="bg-white rounded-xl border border-ink/10 p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-headline font-bold text-lg">{title}</h2>
        {extras}
      </div>
      <div className="space-y-4">{children}</div>
    </section>
  );
}
function Field({ label, children }) {
  return (<div><label className="block text-xs font-bold text-ink/40 uppercase tracking-wider mb-1">{label}</label>{children}</div>);
}
function Select({ label, value, onChange, options }) {
  return (
    <Field label={label}>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="input cursor-pointer">
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </Field>
  );
}
function RepeatingInputs({ items, label, update, add, remove }) {
  return (
    <div className="space-y-2">
      {items.map((item, i) => (
        <div key={i} className="flex gap-2">
          <input value={item} onChange={(e) => update(i, e.target.value)} placeholder={`${label} ${i + 1}`} className="input flex-1" />
          {items.length > 1 && <button onClick={() => remove(i)} className="p-2 text-ink/40 hover:text-red-600"><X size={14} /></button>}
        </div>
      ))}
      <button onClick={add} className="text-xs font-bold text-ink flex items-center gap-1"><Plus size={12} /> Add</button>
    </div>
  );
}
