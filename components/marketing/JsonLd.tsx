export default function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "AQ Technology Services",
    description:
      "Malaysia-based electrical and energy solutions provider specialising in residential and commercial installation, rooftop solar, and EV charger installation.",
    url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://aqtechservices.com.my",
    email: "cannes@outlook.my",
    telephone: "+60163238678",
    areaServed: "Malaysia",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Port Klang",
      addressRegion: "Selangor",
      addressCountry: "MY",
    },
    identifier: [
      { "@type": "PropertyValue", name: "SSM", value: "SA0224833-W" },
      { "@type": "PropertyValue", name: "TIN", value: "IG10589752030" },
    ],
    makesOffer: [
      { "@type": "Offer", name: "Electrical installation & renovation" },
      { "@type": "Offer", name: "Rooftop solar installation" },
      { "@type": "Offer", name: "EV charger installation" },
      { "@type": "Offer", name: "Networking, Alarm & CCTV" },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
