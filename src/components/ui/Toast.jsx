import React from 'react';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';
import { useStore } from '../../store/useStore';

const variantStyles = {
  success: 'bg-lime text-white',
  error: 'bg-red-500 text-white',
  info: 'bg-ink text-paper',
  warning: 'bg-violet text-white'
};
const VariantIcon = { success: CheckCircle, error: AlertCircle, info: Info, warning: AlertCircle };

export default function ToastContainer() {
  const toasts = useStore((s) => s.toasts);
  const dismiss = useStore((s) => s.dismissToast);
  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-2 pointer-events-none">
      {toasts.map((t) => {
        const Icon = VariantIcon[t.variant] || Info;
        return (
          <div
            key={t.id}
            className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg min-w-[280px] max-w-md ${variantStyles[t.variant] || variantStyles.info} animate-[slideIn_.2s_ease-out]`}
            style={{ animation: 'slideInRight .25s ease-out' }}
          >
            <Icon size={18} className="shrink-0" />
            <div className="flex-1 text-sm font-medium">
              {t.title && <p className="font-bold">{t.title}</p>}
              {t.message && <p className={t.title ? 'opacity-90 text-xs' : ''}>{t.message}</p>}
            </div>
            <button onClick={() => dismiss(t.id)} className="opacity-75 hover:opacity-100"><X size={16} /></button>
          </div>
        );
      })}
    </div>
  );
}
