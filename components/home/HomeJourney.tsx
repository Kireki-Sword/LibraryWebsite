import { HeroSection } from "./HeroSection";
import { RatingSection } from "./RatingSection";
import { LibraryFlowSection } from "./LibraryFlowSection";
import { SharedStorySection } from "./SharedStorySection";
import { SocialCinemaSection } from "./SocialCinemaSection";
import { FaqSection } from "./FaqSection";
import { FinalCtaSection } from "./FinalCtaSection";

export function HomeJourney() {
  return (
    <div className="home-journey-shell" data-home-journey-shell>
      <div className="home-journey-stage" data-home-journey-stage>
        <HeroSection />
        <RatingSection />
        <LibraryFlowSection />
        <SharedStorySection />
        <SocialCinemaSection />
        <FaqSection />
        <FinalCtaSection />
      </div>
    </div>
  );
}
