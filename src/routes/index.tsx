import { createFileRoute } from "@tanstack/react-router";

import { Approach } from "@/components/site/Approach";
import { ContactFooter } from "@/components/site/ContactFooter";
import { Hero } from "@/components/site/Hero";
import { InquiryProvider } from "@/components/site/InquiryProvider";
import { Offerings } from "@/components/site/Offerings";
import { SiteHeader } from "@/components/site/SiteHeader";
import { StudioIntro } from "@/components/site/StudioIntro";
import { StudioGallery } from "@/components/site/StudioGallery";
import { StudioMotion } from "@/components/site/StudioMotion";

const TITLE = "House of Amarah — Thoughtful Gifting Studio";
const DESCRIPTION =
  "Hand-poured candles, literary gifts, custom invitations and bespoke gift hampers — thoughtfully made by House of Amarah, with delivery across the UK.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <InquiryProvider>
      <div className="min-h-screen overflow-x-clip bg-background">
        <StudioMotion />
        <SiteHeader />
        <main>
          <Hero />
          <StudioIntro />
          <Offerings />
          <StudioGallery />
          <Approach />
        </main>
        <ContactFooter />
      </div>
    </InquiryProvider>
  );
}
