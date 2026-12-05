import React from 'react';

interface JsonLdProps {
  data: Record<string, any>;
}

/** Server-rendered JSON-LD. `<` is escaped so text in the data can never close the script tag. */
export default function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}
