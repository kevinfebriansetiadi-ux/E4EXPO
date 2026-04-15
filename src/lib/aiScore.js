export function simulateAiScore(job, profile) {
  const jobSkills = (job.skills || []).map((s) => s.toLowerCase());
  const mySkills = (profile.skills || []).map((s) => s.toLowerCase());
  const overlap = jobSkills.filter((s) => mySkills.some((m) => m.includes(s) || s.includes(m))).length;
  const skillsMatch = jobSkills.length ? Math.round((overlap / jobSkills.length) * 100) : 70;

  const expYears = profile.experience?.length ? Math.min(profile.experience.length * 3, 15) : 0;
  const levelTarget = { Entry: 1, Mid: 4, Senior: 7, Executive: 12, Director: 10 }[job.experience] ?? 5;
  const expDelta = Math.abs(expYears - levelTarget);
  const experienceMatch = Math.max(40, 100 - expDelta * 7);

  const cultureMatch = 70 + Math.floor(Math.random() * 25);
  const communicationMatch = 75 + Math.floor(Math.random() * 20);

  const overall = Math.round(
    skillsMatch * 0.4 + experienceMatch * 0.3 + cultureMatch * 0.2 + communicationMatch * 0.1
  );

  return {
    overall: Math.min(99, Math.max(35, overall)),
    breakdown: {
      skills: skillsMatch,
      experience: experienceMatch,
      culture: cultureMatch,
      communication: communicationMatch
    },
    summary: overall >= 85
      ? 'Strong match. Skills and experience closely align with the role.'
      : overall >= 70
      ? 'Good potential. Some skill gaps may require upskilling.'
      : 'Limited overlap. Consider roles closer to your current profile.'
  };
}

export async function runAiScoreWithDelay(job, profile, onProgress) {
  const stages = [
    { label: 'Parsing your CV...', pct: 15 },
    { label: 'Analyzing role requirements...', pct: 35 },
    { label: 'Matching skills and experience...', pct: 65 },
    { label: 'Scoring culture and communication...', pct: 85 },
    { label: 'Finalizing score...', pct: 100 }
  ];
  for (const s of stages) {
    await new Promise((r) => setTimeout(r, 500 + Math.random() * 400));
    onProgress?.(s);
  }
  return simulateAiScore(job, profile);
}
