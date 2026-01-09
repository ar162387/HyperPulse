import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ExpertiseSection from "@/components/ExpertiseSection";
import AppsMarquee from "@/components/AppsMarquee";
import ContentSection, {
  SubmitAppVisual,
  ExpertReviewVisual,
  PartnershipPlanVisual,
  LaunchScaleVisual,
} from "@/components/ContentSection";
import Footer from "@/components/Footer";
import SubmitAppForm from "@/components/SubmitAppForm";
import HorizontalScrollWrapper from "@/components/HorizontalScrollWrapper";

export default function Home() {
  return (
    <>
      <Header />

      <main>
        {/* Hero Section */}
        <Hero />

        {/* Expertise Section */}
        <ExpertiseSection />

        {/* Apps Marquee */}
        <AppsMarquee />

        {/* Horizontal Scroll Content Sections - 4-Step Journey */}
        <section id="process">
          <HorizontalScrollWrapper>
            {[
              /* Step 01: SUBMISSION */
              <ContentSection
                key="submission"
                id="submission"
                step={1}
                title="Application"
                description="Share your app details, business goals, and performance data through our streamlined submission process."
                features={[
                  "Quick 10-minute application",
                  "Secure credential sharing",
                ]}
                visual={<SubmitAppVisual />}
              />,

              /* Step 02: EXPERT REVIEW */
              <ContentSection
                key="expert-review"
                id="expert-review"
                step={2}
                title="Evaluation"
                description="Our specialists analyze your app's market fit, revenue potential, and scalability within 48 hours."
                features={[
                  "Competitive positioning report",
                  "Monetization strategy assessment",
                  "Distribution readiness score",
                ]}
                visual={<ExpertReviewVisual />}
              />,

              /* Step 03: PARTNERSHIP PLAN */
              <ContentSection
                key="partnership-plan"
                id="partnership-plan"
                step={3}
                title="Growth Strategy"
                description="Receive a tailored partnership agreement outlining revenue targets, distribution channels, and success milestones."
                features={[
                  "Dedicated launch manager",
                  "Custom KPI dashboard",
                  "90-day growth roadmap",
                ]}
                visual={<PartnershipPlanVisual />}
              />,

              /* Step 04: LAUNCH & SCALE */
              <ContentSection
                key="launch-scale"
                id="launch-scale"
                step={4}
                title="Launch & Scale"
                description="Go live across our distribution network with full analytics visibility and ongoing optimization support."
                features={[
                  "Multi-channel deployment",
                  "Live performance tracking",
                  "Weekly strategy sessions",
                ]}
                visual={<LaunchScaleVisual />}
              />,
            ]}
          </HorizontalScrollWrapper>
        </section>

        <SubmitAppForm />
      </main>

      <Footer />
    </>
  );
}

