import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Preloader } from "@/components/site/Preloader";
import { Navbar } from "@/components/site/Navbar";
import { BookingDialog } from "@/components/site/BookingDialog";
import { useReveal } from "@/components/site/useReveal";
import { Contact, Faq, Footer, Hero, OurWork, Process, Services, Testimonials, WhoWeHelp, WhyChooseUs } from "@/components/site/Sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Creative Editing Agency — We Create. You Grow." },
      { name: "description", content: "Content strategy, video editing of your footage, content preparation and publishing for creators, brands and businesses." },
      { property: "og:title", content: "Creative Editing Agency — We Create. You Grow." },
      { property: "og:description", content: "Your Content. Our Strategy. Organic Growth." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [bookOpen, setBookOpen] = useState(false);
  const openBook = () => setBookOpen(true);
  useReveal();
  return (
    <>
      <Preloader />
      <Navbar onBook={openBook} />
      <main>
        <Hero onBook={openBook} />
        <Services />
        <WhoWeHelp />
        <WhyChooseUs />
        <Process />
        <Testimonials />
        <Faq />
        <Contact onBook={openBook} />
        <OurWork onBook={openBook} />
      </main>
      <Footer />
      <BookingDialog open={bookOpen} onOpenChange={setBookOpen} />
    </>
  );
}
