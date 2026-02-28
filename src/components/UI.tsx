import React from 'react';
import { useDark } from '../DarkModeContext';

export const Card: React.FC<{
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}> = ({ title, subtitle, children }) => {
  const dark = useDark();
  return (
    <div className="glass rounded-2xl p-5" style={{ background: dark ? "var(--card-dark)" : "var(--card)" }}>
      <div className="mb-4">
        <h2 className={`text-xl font-bold ${dark ? "text-gray-100" : "text-[var(--black)]"}`}>{title}</h2>
        {subtitle && <p className={`text-sm ${dark ? "text-gray-400" : "text-black/60"}`}>{subtitle}</p>}
      </div>
      {children}
    </div>
  );
};

export const Toggle: React.FC<{
  label?: string;
  value: boolean;
  onChange: (value: boolean) => void;
}> = ({ label, value, onChange }) => {
  const dark = useDark();
  return (
    <button
      onClick={() => onChange(!value)}
      className={`px-2 py-1 rounded-full border transition flex items-center gap-2 ${
        value
          ? dark ? "bg-white text-black border-white" : "bg-black text-white border-black"
          : dark ? "bg-white/10 border-white/30 text-gray-300" : "bg-white/60 border-black/20"
      }`}
    >
      <span className={`inline-block w-5 h-5 rounded-full transition ${
        value
          ? dark ? "bg-black" : "bg-white"
          : dark ? "bg-gray-400" : "bg-black"
      }`} />
      {label && <span className="text-xs font-semibold">{label}</span>}
    </button>
  );
};

export const LogoMark: React.FC = () => {
  return (
    <div className="relative w-12 h-12 shrink-0">
      <div className="absolute inset-0 rounded-2xl" style={{ background: "linear-gradient(135deg, var(--black), var(--red))" }} />
      <div className="absolute inset-[3px] rounded-2xl" style={{ background: "linear-gradient(135deg, #0f766e, #a3e635)" }} />
      <div className="absolute inset-0 flex items-center justify-center text-black font-extrabold">FX</div>
    </div>
  );
};

export const Badge: React.FC<{ color?: "red" | "bronze" | "teal" }> = ({ color = "red" }) => {
  const bg = color === "red" ? "#e11d48" : color === "bronze" ? "#7a4b2a" : "#0f766e";
  return <span className="chip" style={{ background: bg, color: "white" }} />;
};

export const Field: React.FC<{ label: string; value: string }> = ({ label, value }) => {
  const dark = useDark();
  return (
    <div className="grid gap-1">
      <div className={`text-xs ${dark ? "text-gray-400" : "text-black/60"}`}>{label}</div>
      <div className={`px-3 py-2 rounded-lg border ${dark ? "bg-white/10 border-white/10 text-gray-200" : "bg-white/80 border-black/10"}`}>{value}</div>
    </div>
  );
};

export const Modal: React.FC<{ title: string; children: React.ReactNode; onClose: () => void }> = ({ title, children, onClose }) => {
  const dark = useDark();
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div
        className={`relative w-full max-w-5xl glass rounded-2xl p-6 ${dark ? "text-gray-100" : ""}`}
        style={{ background: dark ? "var(--card-dark)" : "var(--card)" }}
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className={`text-lg font-bold ${dark ? "text-gray-100" : "text-[var(--black)]"}`}>{title}</h3>
          <button className="px-3 py-1 rounded-lg bg-[var(--red)] text-white" onClick={onClose}>Close</button>
        </div>
        {children}
      </div>
    </div>
  );
};
