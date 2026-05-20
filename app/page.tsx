import Footer from "components/layout/footer";
import { ProductJsonLd } from "components/product/product-json-ld";
import { ScrollAnimate } from "components/scroll-animate";
import { Benefits } from "components/sections/benefits";
import { FAQ } from "components/sections/faq";
import { FinalCTA } from "components/sections/final-cta";
import { Hero } from "components/sections/hero";
import { HowItWorks } from "components/sections/how-it-works";
import { PainPoints } from "components/sections/pain-points";
import { ProductShowcase } from "components/sections/product-showcase";
import { SocialProof } from "components/sections/social-proof";
import { getProducts } from "lib/shopify";

export const metadata = {
  title: "Echo Repel — Ultrasonic Car Rat Repellent | 180-Day Damage Refund",
  description:
    "Protect your car's wiring from rats with Echo Repel. Ultrasonic + LED strobe + vibration sensor. 5-minute install. 180-day rat damage refund. Ships across India.",
  openGraph: {
    type: "website",
  },
};

export default async function HomePage() {
  let product;
  try {
    const products = await getProducts({});
    product = products[0];
  } catch {
    // Shopify not configured yet — render with placeholder data
  }

  return (
    <>
      {product && <ProductJsonLd product={product} />}
      <Hero product={product} />
      <ScrollAnimate>
        <PainPoints />
      </ScrollAnimate>
      <ScrollAnimate>
        <HowItWorks />
      </ScrollAnimate>
      <ScrollAnimate>
        <ProductShowcase />
      </ScrollAnimate>
      <ScrollAnimate>
        <Benefits />
      </ScrollAnimate>
      <ScrollAnimate>
        <SocialProof />
      </ScrollAnimate>
      <ScrollAnimate>
        <FAQ />
      </ScrollAnimate>
      <ScrollAnimate>
        <FinalCTA product={product} />
      </ScrollAnimate>
      <Footer />
    </>
  );
}
