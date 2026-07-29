import type { Metadata } from "next";
import { ResetNav } from "@/components/auth/ResetNav";
import { ResetPageContent } from "@/components/auth/ResetPageContent";
import { BodyClass } from "@/components/legacy/BodyClass";
import { LegacyScriptLoader } from "@/components/legacy/LegacyScriptLoader";

export const metadata: Metadata = { title: "Reset password" };
const scripts = [
  { src: "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2" },
  { src: "/javaScript/Auth/supabaseClient.js" },
  { src: "/javaScript/Auth/reset-password.js" },
];
export default function ResetPasswordPage() { return <>
  <BodyClass className="auth-site auth-reset-site" />
  <ResetNav />
  <ResetPageContent />
  <LegacyScriptLoader scripts={scripts} />
</>; }
