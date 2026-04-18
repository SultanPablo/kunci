import React from 'react';

const StructuredData = () => {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Ahli Kunci Kupang",
    "image": "https://kunci-kupang.vercel.app/logo.png", // Placeholder
    "description": "Layanan ahli kunci panggilan 24 jam di Kupang untuk mobil, motor, rumah. Spesialis duplikat, immobilizer, smartkey, dan keyless.",
    "telephone": "+6281339424336",
    "priceRange": "$$",
    "address": [
      {
        "@type": "PostalAddress",
        "streetAddress": "Depan Ferrari Variasi Kupang",
        "addressLocality": "Kupang",
        "addressRegion": "NTT",
        "addressCountry": "ID"
      },
      {
        "@type": "PostalAddress",
        "streetAddress": "Belakang Pasar Oebobo",
        "addressLocality": "Kupang",
        "addressRegion": "NTT",
        "addressCountry": "ID"
      }
    ],
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        "opens": "09:00",
        "closes": "17:00",
        "description": "Lokasi: Depan Ferrari Variasi"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        "opens": "17:00",
        "closes": "23:59",
        "description": "Lokasi: Pasar Oebobo (Panggilan)"
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
};

export default StructuredData;
