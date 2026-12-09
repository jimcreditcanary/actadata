import { HomeHero } from "@/components/home/hero";
import { ExperienceStrip } from "@/components/sections/experience-strip";
import { HomeProblem } from "@/components/home/problem";
import { HomeEngagements } from "@/components/home/engagements";
import { HomeProgramme } from "@/components/home/programme";
import { HomeLeadership } from "@/components/home/leadership";
import { HomeCaseStudy } from "@/components/home/case-study";
import { HomeSectors, HomeFaq } from "@/components/home/sectors-faq";
import { ContactFooter } from "@/components/sections/contact-footer";

/**
 * Home, rebuilt Dec 2026 around "data and AI transformation" and the light
 * theme. The order is the argument:
 *
 *   1. The promise          - transformation, built and handed over (hero)
 *   2. Who we've worked with - the brand strip
 *   3. Why it stalls         - AI is only as good as the data under it
 *   4. Ways in, with prices  - Discovery, one area, whole business, and
 *                              coaching and advisory by the day (one strip)
 *   5. How it runs           - five stages, metric tree, second brain
 *   6. Who it is for         - every seat at the leadership table
 *   7. Proof                 - the case study, on the opal surface
 *   8. Your sector           - chips to every sector page
 *   9. Objections            - six questions, verbatim from /faq
 *  10. Book a call            - opal contact band + footer
 *
 * Nothing on this page is typed twice: prices and features come from
 * lib/economics.ts via the pricing `plans`, the five stages from lib/stages.ts,
 * the case study from lib/posts.ts, sectors from lib/sectors.ts and the FAQ from
 * lib/seo.ts.
 *
 * What moved off home in the rebuild, still one click away:
 *   - The full Summary Page demo -> /what-we-build (the hero carries a miniature)
 *   - NotATechCompany            -> the sector pages, where it already lived
 *   - The writing cards          -> /blog; the problem cards link to three posts
 *
 * BUDGET: measure the mobile height (390px) before adding a section. It was
 * 12,175px before the rebuild; see the commit for the figure after it.
 */
export default function Page() {
  return (
    <>
      <HomeHero />
      <ExperienceStrip />
      <HomeProblem />
      <HomeEngagements />
      <HomeProgramme />
      <HomeLeadership />
      <HomeCaseStudy />
      <HomeSectors />
      <HomeFaq />
      <ContactFooter />
    </>
  );
}
