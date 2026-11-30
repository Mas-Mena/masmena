// Lazy entry for the Arabic pages, so their content isn't in the main bundle.
import React from 'react';
import { arServiceBySlug } from '../../data/ar';
import { ArabicHome, ArabicServicePage } from './ArabicPages';

const ArabicRoute: React.FC<{ slug: string }> = ({ slug }) => {
  const s = arServiceBySlug(slug);
  return s ? <ArabicServicePage service={s} /> : <ArabicHome />;
};
export default ArabicRoute;
