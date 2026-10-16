import React from 'react';
import { getEnterpriseKnowledgeGraph, getLocalizedFaqSchema, getShaheenSafiPersonSchema } from '@/lib/seo';

interface JsonLdProps {
  type?: 'enterprise' | 'person' | 'faq' | 'custom';
  locale?: string;
  customData?: Record<string, any>;
}

export default function JsonLd({ type = 'enterprise', locale = 'en', customData }: JsonLdProps) {
  let schemaData: any;

  if (type === 'enterprise') {
    schemaData = getEnterpriseKnowledgeGraph(locale);
  } else if (type === 'person') {
    schemaData = {
      '@context': 'https://schema.org',
      ...getShaheenSafiPersonSchema(locale),
    };
  } else if (type === 'faq') {
    schemaData = getLocalizedFaqSchema(locale);
  } else if (type === 'custom' && customData) {
    schemaData = customData;
  }

  if (!schemaData) return null;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
    />
  );
}
