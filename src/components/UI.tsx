import React from 'react';

export const Card: React.FC<{
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}> = ({ title, subtitle, children }) => {
  return (
    <div className="glass rounded-2xl p-5 h-full" style={{ background: "var(--card)" }}>
      <div className="mb-4">
        <h2 className="text-xl font-bold">{title}</h2>
        {subtitle && <p className="text-sm opacity-70">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
};

export const Toggle: React.FC<{
  label: string;
  value: boolean;
  onChange: (value: boolean) => void;
}> = ({ label, value, onChange }) => {
  return (
    <div className="flex items-center gap-2">
      <span className="text-sm font-medium">{label}</span>
      <button
        onClick={() => onChange(!value)}
        className={`w-12 h-6 rounded-full relative transition-colors ${
          value ? "bg-[var(--red)]" : "bg-gray-300"
        }`}
      >
        <span
          className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
            value ? "left-7" : "left-1"
          }`}
        />
      </button>
    </div>
  );
};

export const LogoMark: React.FC = () => {
  return (
    <div className="w-12 h-12 rounded-xl bg-[var(--red)] flex items-center justify-center text-white font-bold text-xl">
      FX
    </div>
  );
};