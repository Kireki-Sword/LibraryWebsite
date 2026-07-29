import { HomeJourney } from "@/components/home/HomeJourney";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { LegacyScriptLoader } from "@/components/legacy/LegacyScriptLoader";

const scripts = [
  { src: "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2" },
  { src: "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/gsap.min.js" },
  { src: "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/ScrollTrigger.min.js" },
  { src: "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/ScrollToPlugin.min.js" },
  { src: "/javaScript/Home/homeScroll.js" },
  { src: "/javaScript/Home/section-1.js" },
  { src: "/javaScript/Home/changeCardSection1.js" },
  { src: "/javaScript/Home/section-2.js" },
  { src: "/javaScript/Home/section-3.js" },
  { src: "/javaScript/Home/section-4.js" },
  { src: "/javaScript/Home/section-5.js" },
  { src: "/javaScript/Home/section-6.js" },
  { src: "/javaScript/Home/section-7.js" },
  { src: "/javaScript/Home/footer.js" },
] as const;

export default function HomePage() {
  return (
    <>
      <SiteHeader active="home" />
      <HomeJourney />
      <SiteFooter />
      <LegacyScriptLoader scripts={[...scripts]} />
    </>
  );
}
