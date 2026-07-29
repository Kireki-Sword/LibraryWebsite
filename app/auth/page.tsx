import type { Metadata } from "next";
import { AuthNav } from "@/components/auth/AuthNav";
import { AuthPageContent } from "@/components/auth/AuthPageContent";
import { BodyClass } from "@/components/legacy/BodyClass";
import { LegacyScriptLoader } from "@/components/legacy/LegacyScriptLoader";

export const metadata: Metadata = { title: "Log in" };
const scripts = [
  { src: "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2" },
  { src: "/javaScript/Auth/supabaseClient.js" },
  { src: "/javaScript/Auth/auth.js" },
];
export default function AuthPage() { return <>
  <BodyClass className="auth-site" attributes={{ "data-auth-mode": "login" }} />
  <a className="auth-skip-link" href="#auth-main">Skip to form</a>
  <AuthNav />
  <AuthPageContent />
  <LegacyScriptLoader scripts={scripts} />
</>; }
