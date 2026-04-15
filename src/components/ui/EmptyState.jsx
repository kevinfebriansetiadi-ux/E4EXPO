import React from 'react';

export default function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-6">
      {Icon && (
        <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center mb-4 text-ink/60">
          <Icon size={28} />
        </div>
      )}
      <h3 className="font-headline font-bold text-lg text-ink mb-1">{title}</h3>
      {description && <p className="text-sm text-ink/60 max-w-sm mb-6">{description}</p>}
      {action}
    </div>
  );
}
