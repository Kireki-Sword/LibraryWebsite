"use client";

import { useEffect } from "react";

type ScriptSpec = { src: string; type?: "module" | "text/javascript" };

function loadScript(spec: ScriptSpec): Promise<HTMLScriptElement> {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(`script[data-inkwell-src="${spec.src}"]`);
    if (existing?.dataset.loaded === "true") { resolve(existing); return; }
    const script = existing ?? document.createElement("script");
    script.src = spec.src;
    script.async = false;
    script.dataset.inkwellSrc = spec.src;
    if (spec.type) script.type = spec.type;
    script.addEventListener("load", () => { script.dataset.loaded = "true"; resolve(script); }, { once: true });
    script.addEventListener("error", () => reject(new Error(`Could not load ${spec.src}`)), { once: true });
    if (!existing) document.body.appendChild(script);
  });
}

export function LegacyScriptLoader({ scripts }: { scripts: ScriptSpec[] }) {
  useEffect(() => {
    let cancelled = false;
    (async () => {
      for (const script of scripts) {
        if (cancelled) return;
        try { await loadScript(script); } catch (error) { console.error(error); return; }
      }
    })();
    return () => { cancelled = true; };
  }, [scripts]);
  return null;
}
