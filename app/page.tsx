import BackgroundVideo from "@/components/BackgroundVideo";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import WhatThisIs from "@/components/WhatThisIs";
import CaseStudies from "@/components/CaseStudies";
import Team from "@/components/Team";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <BackgroundVideo />
      <Nav />
      <main className="relative">
        <Hero />
        <WhatThisIs />
        <CaseStudies />
        <Team />
      </main>
      <Footer />
    </>
  );
}
