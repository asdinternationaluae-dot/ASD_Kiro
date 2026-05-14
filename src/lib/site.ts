export const site = {
  name: 'ASD International',
  legalName: 'ASD International Medical Requisites LLC',
  tagline: 'Innovation for your health',
  description:
    'A leading medical company based in the UAE, dedicated to advancing human health through pharmaceutical-grade nutritional supplements.',
  /** ISO date stamped at build time. Useful for cache busting and as a
   *  visible "last deployed" indicator in the footer. */
  builtAt: process.env.VERCEL_GIT_COMMIT_SHA
    ? `${new Date().toISOString().slice(0, 10)} · ${process.env.VERCEL_GIT_COMMIT_SHA.slice(0, 7)}`
    : new Date().toISOString().slice(0, 10),
  contact: {
    email: 'info@asdinternational.co',
    phone: '+971 2 245 9549',
    address: 'Block 2 - Store No.3, ICAD III, Abu Dhabi, UAE',
    addressLines: [
      'Block 2 - Store No.3',
      'Abu Dhabi Industrial City - ICAD III',
      'Abu Dhabi, UAE',
    ],
    linkedin:
      'https://www.linkedin.com/company/asd-international-medical-requisites',
    mapsEmbedUrl:
      'https://maps.google.com/maps?q=ASD%20International%20Medical%20Requisites%20LLC&t=&z=15&ie=UTF8&iwloc=&output=embed',
    mapsLink:
      'https://www.google.com/maps/search/?api=1&query=ASD+International+Medical+Requisites+LLC',
  },
  stats: [
    { label: 'Countries Served', value: 12, suffix: '+' },
    { label: 'Premium Products', value: 11, suffix: '' },
    { label: 'Patients Helped', value: 250, suffix: 'k+' },
    { label: 'Quality Guaranteed', value: 100, suffix: '%' },
  ],
  values: [
    {
      title: 'Advanced Formulation',
      body: 'Pharmaceutical-grade ingredients optimized for maximum cellular absorption.',
    },
    {
      title: 'Rigorous Testing',
      body: 'Every batch undergoes strict quality control to ensure purity and potency.',
    },
    {
      title: 'Proven Results',
      body: 'Trusted by healthcare professionals and patients worldwide.',
    },
  ],
  partners: [
    {
      name: 'Fulton Pharma',
      country: 'Italy',
      kind: 'Pharmaceutical Partner',
      blurb:
        'A premier European pharmaceutical company. ASD International collaborates with Fulton Pharma to distribute specialized medical lines including the high-performance INPRO portfolio.',
    },
  ],
  nav: [
    { href: '/', label: 'Home' },
    { href: '/products', label: 'Products' },
    { href: '/#about', label: 'About' },
    { href: '/#partners', label: 'Partners' },
    { href: '/#contact', label: 'Contact' },
  ],
};
