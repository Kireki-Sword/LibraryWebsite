import type { Metadata } from "next";
import { SearchPageContent } from "@/components/search/SearchPageContent";
import { StoryCardTemplate } from "@/components/search/StoryCardTemplate";
import { SearchFooter } from "@/components/layout/SearchFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { BodyClass } from "@/components/legacy/BodyClass";
import { LegacyScriptLoader } from "@/components/legacy/LegacyScriptLoader";

export const metadata: Metadata = { title: "Search Stories" };
const scripts = [
  { src: "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2" },
  { src: "/javaScript/Search/search.js", type: "module" as const },
];
export default function SearchPage() { return <>
  <BodyClass className="search-site" />
  <SiteHeader active="search" />
  <SearchPageContent />
  <SearchFooter />
  <StoryCardTemplate />
  <LegacyScriptLoader scripts={scripts} />
</>; }
