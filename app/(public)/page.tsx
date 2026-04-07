import { HeroSlider } from "@/components/home/hero-slider";
import { CompanyIntro } from "@/components/home/company-intro";
import { TargetAudience } from "@/components/home/target-audience";
import { ServicesOverview } from "@/components/home/services-overview";
import { RecentWorks } from "@/components/home/recent-works";
import { CtaSection } from "@/components/home/cta-section";
import { getActiveSlides } from "@/lib/queries";

export default async function Home() {
  const slides = await getActiveSlides();

  return (
    <>
      <HeroSlider slides={slides} />
      <CompanyIntro />
      <TargetAudience />
      <ServicesOverview />
      <RecentWorks />
      <CtaSection />
    </>
  );
}
