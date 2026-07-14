import PublicLayout from "../../layouts/PublicLayout";

import Hero from "../../components/sales/Hero/Hero";
import Features from "../../components/sales/Features/Features";
import CTA from "../../components/sales/CTA/CTA";

function Landing() {

  return (

    <PublicLayout>

      <Hero />

      <Features />

      <CTA />

    </PublicLayout>

  );

}

export default Landing;