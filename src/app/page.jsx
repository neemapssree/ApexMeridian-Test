import Image from "next/image";
import HomeBanner from "./_components/HomeBanner";
import Services from "./_components/Services";
import WhyApex from "./_components/WhyApex";
import CTA from "./_components/CTA";
import Footer from "./_components/Footer";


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
