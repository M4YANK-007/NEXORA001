import { useSyncExternalStore } from "react";

const KEY = "nexora-workspace-data-v1";
const defaults = {
  components: [
    { id: "cmp-button", name: "Button", category: "Actions", description: "Triggers an action." },
    { id: "cmp-input", name: "Input", category: "Forms", description: "Collects a short text value." },
    { id: "cmp-modal", name: "Modal", category: "Overlays", description: "Displays focused content." },
    { id: "cmp-tabs", name: "Tabs", category: "Navigation", description: "Switches between content panels." },
    { id: "cmp-toast", name: "Toast", category: "Feedback", description: "Shows a short status message." },
    { id: "cmp-card", name: "Card", category: "Layout", description: "Groups related information." },
  ],
  applications: [
    { id: "app-design", name: "Design System", status: "Healthy", version: "3.4.0", owner: "Platform Team" },
    { id: "app-analytics", name: "Analytics", status: "Healthy", version: "2.1.7", owner: "Data Team" },
    { id: "app-admin", name: "Admin Console", status: "Degraded", version: "1.8.2", owner: "Core Team" },
    { id: "app-docs", name: "Documentation", status: "Healthy", version: "4.0.1", owner: "DX Team" },
  ],
  tokens: [
    ...[["--color-background", "#0a0c10"], ["--color-surface", "#12151b"], ["--color-text-primary", "#e7eaf0"], ["--color-accent", "#4fb3ff"], ["--color-success", "#34d399"], ["--color-warning", "#e3a445"]].map(([name,value])=>({id:`tok-${name}`,group:"Color",name,value})),
    ...[["Inter", "Interface font"], ["JetBrains Mono", "Monospace font"], ["12px", "Small text"], ["20px", "Section headings"], ["28px", "Page headings"]].map(([name,value],i)=>({id:`tok-type-${i}`,group:"Typography",name,value})),
    ...[["4px", "space-1"], ["8px", "space-2"], ["12px", "space-3"], ["16px", "space-4"], ["24px", "space-6"], ["32px", "space-8"]].map(([name,value],i)=>({id:`tok-space-${i}`,group:"Spacing",name,value})),
    ...[["6px", "Small"], ["10px", "Medium"], ["14px", "Large"], ["999px", "Pill"]].map(([name,value],i)=>({id:`tok-radius-${i}`,group:"Radius",name,value})),
    ...[["120ms", "Fast"], ["180ms", "Base"], ["260ms", "Slow"]].map(([name,value],i)=>({id:`tok-motion-${i}`,group:"Motion",name,value})),
  ],
};
let snapshot;
const listeners = new Set();
function load() {
  if (snapshot) return snapshot;
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    snapshot = saved && Array.isArray(saved.components) && Array.isArray(saved.applications) && Array.isArray(saved.tokens) ? saved : defaults;
  } catch { snapshot = defaults; }
  return snapshot;
}
function emit(next) {
  snapshot = next;
  try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* storage may be unavailable */ }
  listeners.forEach(listener => listener());
}
if (typeof window !== "undefined") window.addEventListener("storage", event => {
  if (event.key === KEY) { snapshot = null; listeners.forEach(listener => listener()); }
});
export function useWorkspaceData() {
  const data = useSyncExternalStore(listener => { listeners.add(listener); return () => listeners.delete(listener); }, load, () => defaults);
  const add = (kind, item) => emit({ ...load(), [kind]: [...load()[kind], { ...item, id: `${kind.slice(0,3)}-${Date.now()}-${Math.random().toString(36).slice(2,7)}` }] });
  const remove = (kind, id) => emit({ ...load(), [kind]: load()[kind].filter(item => item.id !== id) });
  return { ...data, add, remove };
}
