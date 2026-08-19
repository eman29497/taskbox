import React from 'react';
export default function Task({ task: { id, title, state } }: { task: { id: string; title: string; state: string } }) {
  return (
    <div className={`flex items-center justify-between p-4 rounded-xl bg-white border border-slate-300 shadow-sm ${state}`}>
      <span className="text-slate-800 font-medium">{title}</span>
    </div>
  );
}