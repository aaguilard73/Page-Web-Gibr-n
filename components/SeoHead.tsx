import React, { useMemo } from "react";
import { Helmet } from "react-helmet-async";
import { SEO } from "../data/seo";
import { collections } from "../data/collections";

export const SeoHead: React.FC = () => {
  const jsonLd = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "JewelryStore",
      name: "GiDo — Architettura d’Argento",
      url: SEO.url,
      image: SEO.ogImage,
      description: SEO.description,
      brand: { "@type": "Brand", name: "GiDo" },
      sameAs: [SEO.instagram],
      areaServed: "MX",
      foundingDate: "2004",
      makesOffer: collections.map((c) => ({
        "@type": "Offer",
        name: c.title,
        description: c.description,
        url: `${SEO.url}#colecciones`,
        category: "JewelryCollection",
      })),
    }),
    []
  );

  return (
    <Helmet>
      <html lang="es" />
      <title>{SEO.title}</title>
      <meta name="description" content={SEO.description} />
      <meta name="keywords" content={SEO.keywords} />
      <link rel="canonical" href={SEO.url} />
      <meta name="robots" content="index,follow,max-image-preview:large" />
      <meta name="theme-color" content="#0b0c0e" />

      <meta property="og:site_name" content={SEO.siteName} />
      <meta property="og:title" content={SEO.title} />
      <meta property="og:description" content={SEO.description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={SEO.url} />
      <meta property="og:image" content={SEO.ogImage} />
      <meta property="og:locale" content={SEO.locale} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={SEO.title} />
      <meta name="twitter:description" content={SEO.description} />
      <meta name="twitter:image" content={SEO.ogImage} />

      <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
    </Helmet>
  );
};