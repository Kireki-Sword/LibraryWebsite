import type { Metadata } from "next";
import { DetailPageContent } from "@/components/detail/DetailPageContent";
import { DetailFooter } from "@/components/layout/DetailFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { BodyClass } from "@/components/legacy/BodyClass";
import { LegacyScriptLoader } from "@/components/legacy/LegacyScriptLoader";

export const metadata: Metadata = { title: "Title Details" };
const scripts = [
  { src: "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2" },
  { src: "/javaScript/Detail/detail.js", type: "module" as const },
];
export default function DetailPage() { return <>
  <BodyClass className="detail-site" />
  <SiteHeader active="search" />
  <DetailPageContent />
  <DetailFooter />
  <LegacyScriptLoader scripts={scripts} />
</>; }
