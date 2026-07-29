"use client";

import { useEffect } from "react";

export function BodyClass({ className = "", attributes = {} }: { className?: string; attributes?: Record<string, string> }) {
  useEffect(() => {
    const previousClass = document.body.className;
    const previousValues = new Map<string, string | null>();
    document.body.className = className;
    Object.entries(attributes).forEach(([name, value]) => {
      previousValues.set(name, document.body.getAttribute(name));
      document.body.setAttribute(name, value);
    });
    return () => {
      document.body.className = previousClass;
      previousValues.forEach((value, name) => {
        if (value === null) document.body.removeAttribute(name);
        else document.body.setAttribute(name, value);
      });
    };
  }, [className, attributes]);
  return null;
}
