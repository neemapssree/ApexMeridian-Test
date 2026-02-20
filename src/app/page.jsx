import Image from "next/image";
import HomeBanner from "./_components/HomeBanner";
import Services from "./_components/Services";
import WhyApex from "./_components/WhyApex";
import CTA from "./_components/CTA";
import Footer from "./_components/Footer";


export const metadata = {
  title: "Home | Apex Meridian Strategic Advisory",
  description: "Transform complexity into competitive advantage. Apex Meridian provides strategic solutions for private equity firms and growth-focused CEOs.",
};

export default function Home() {
  return (
    <>
      <div className="w-full">
        <HomeBanner />
        <Services />
        <WhyApex />
        <CTA />
      </div>
    </>
  );
}
