import { setRequestLocale, getTranslations } from "next-intl/server";
import Hero from "@/components/marketing/Hero";
import About from "@/components/marketing/About";
import Services from "@/components/marketing/Services";
import FeatureSplit from "@/components/marketing/FeatureSplit";
import Partners from "@/components/marketing/Partners";
import Careers from "@/components/marketing/Careers";
import Contact from "@/components/marketing/Contact";
import type { Locale } from "@/i18n/routing";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const tSolar = await getTranslations({ locale, namespace: "solar" });
  const tEv = await getTranslations({ locale, namespace: "ev" });

  return (
    <>
      <Hero />
      <About />
      <Services />
      <FeatureSplit
        id="solar"
        eyebrow={tSolar("eyebrow")}
        title={tSolar("title")}
        body={tSolar("body")}
        bullets={tSolar.raw("bullets") as string[]}
        image={{
          src: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80",
          alt: "Rooftop solar panels",
        }}
        background="mist"
      />
      <FeatureSplit
        id="ev"
        eyebrow={tEv("eyebrow")}
        title={tEv("title")}
        body={tEv("body")}
        bullets={tEv.raw("bullets") as string[]}
        image={{
          src: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=1200&q=80",
          alt: "EV charger being plugged into a car",
        }}
        reverse
        background="white"
      />
      <Partners />
      <Careers />
      <Contact />
    </>
  );
}
