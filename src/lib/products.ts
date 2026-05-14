export type Ingredient = { name: string; amount: string };

export type Product = {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  ingredients: Ingredient[];
  benefits: string[];
  dosage: string;
  packSize?: string;
  form: string;
  image: string;
  imageAlt: string;
  featured: boolean;
  /** Visual accent for cards/3D — derived from logo palette */
  accent: 'brand' | 'leaf';
};

/**
 * Product catalogue mirrors asdinternationaluae.com.
 * Copy was rephrased for compliance with licensing restrictions; the
 * factual content (ingredients, dosage, benefits, indications) was
 * preserved. Product imagery is hosted locally under /public/img/.
 */
export const products: Product[] = [
  {
    slug: 'asd-sustained-vit',
    name: 'ASD SUSTAINED VIT',
    category: 'Vitamins & Minerals',
    tagline: '20 essential vitamins & minerals · sustained-release',
    description:
      'A comprehensive multi-nutrient formula with 20 essential vitamins and minerals, built on patented sustained-release technology that delivers a gradual, consistent stream of nutrients across the day for steady energy, focus, and long-lasting wellness support.',
    ingredients: [
      { name: 'Calcium', amount: '155.5 mg' },
      { name: 'Phosphorous', amount: '120 mg' },
      { name: 'Magnesium', amount: '120 mg' },
      { name: 'Vitamin C', amount: '36 mg' },
      { name: 'Iron', amount: '21 mg' },
      { name: 'Beta-Carotene', amount: '7.5 mg' },
      { name: 'Vitamin B3', amount: '7.25 mg' },
      { name: 'Vitamin B5', amount: '4.81 mg' },
      { name: 'Vitamin E', amount: '4.41 mg' },
      { name: 'Zinc', amount: '3.6 mg' },
      { name: 'Vitamin B6', amount: '1.2 mg' },
      { name: 'Vitamin B1', amount: '0.6 mg' },
      { name: 'Vitamin B2', amount: '0.6 mg' },
      { name: 'Manganese', amount: '0.6 mg' },
      { name: 'Copper', amount: '0.48 mg' },
      { name: 'Folic Acid', amount: '400 µg' },
      { name: 'Iodine', amount: '48 µg' },
      { name: 'Selenium', amount: '30 mcg' },
      { name: 'Vitamin D3', amount: '400 IU / 10 µg' },
      { name: 'Vitamin B12', amount: '1.2 µg' },
    ],
    benefits: [
      'Supports a healthy pregnancy',
      'Improves bone health',
      'Provides continuous energy and metabolic support across the day',
      'Supports immunity and vision',
      'Enhances hormonal balance and thyroid function',
      'Helps protect against anemia and supports focus',
    ],
    dosage: 'As directed by a healthcare professional.',
    form: 'Sustained-release tablet',
    image: '/img/ASDSustainedVit.png',
    imageAlt: 'ASD SUSTAINED VIT pack — 20 vitamins & minerals',
    featured: true,
    accent: 'brand',
  },
  {
    slug: 'zinco-q10',
    name: 'Zinco Q10',
    category: 'Antioxidants & Minerals',
    tagline: 'Patent dual-defense formula: Zinc + Coenzyme Q10',
    description:
      'A patented formula combining Zinc with Coenzyme Q10 to deliver dual antioxidant defense, supporting cellular energy production and overall wellness.',
    ingredients: [
      { name: 'Zinc Citrate', amount: '25 mg' },
      { name: 'Coenzyme Q10', amount: '100 mg' },
    ],
    benefits: [
      'Immunity booster',
      'Supports male and female fertility',
      'Helps regulate hormone levels without side effects',
      'Supports heart health and diabetes management',
      'Promotes healthy skin aging, wound healing, and reduces headaches',
      'Supports exercise performance',
    ],
    dosage: 'One capsule twice daily, or as directed by a doctor.',
    packSize: '30 capsules',
    form: 'Capsule',
    image: '/img/ZincoQ10_v2.png',
    imageAlt: 'Zinco Q10 pack — Zinc and Coenzyme Q10',
    featured: true,
    accent: 'leaf',
  },
  {
    slug: 'inpro',
    name: 'INPRO',
    category: 'Specialty Supplement',
    tagline: 'Lactoferrin + Hyaluronic Acid rectal suppository',
    description:
      'A rectal suppository combining Lactoferrin and Hyaluronic Acid. Its systemic antibacterial and anti-inflammatory action makes it a strong choice for both men and women across a range of anorectal and pelvic conditions.',
    ingredients: [
      { name: 'Lactoferrin', amount: 'Rectal suppository' },
      { name: 'Hyaluronic Acid', amount: 'Rectal suppository' },
    ],
    benefits: [
      'Helps with hemorrhoids, anorectal disease, and constipation',
      'Men: chronic prostatitis, chronic pelvic pain syndrome, bacterial infections',
      'Women: chronic pelvic pain syndrome, cystitis, vaginitis and other infectious conditions',
      'Dual antibacterial and anti-inflammatory systemic action',
      'Suitable for both male and female patients',
    ],
    dosage: '1 to 2 suppositories daily, or as directed by a doctor.',
    packSize: 'Available in 10 or 20 suppositories',
    form: 'Rectal suppository',
    image: '/img/Inpro.png',
    imageAlt: 'INPRO suppository pack',
    featured: true,
    accent: 'brand',
  },
  {
    slug: 'asd-iron',
    name: 'ASD IRON',
    category: 'Iron Supplement',
    tagline: 'Liposomal & nano-tech iron — gentle on the gut',
    description:
      'An advanced food supplement designed to help manage various types of anemia, using a unique liposomal and nanotechnology delivery system that improves absorption, bioavailability and efficacy. Gentle and well-tolerated — free from the typical side effects of conventional iron supplements such as constipation, metallic taste, or gastric discomfort.',
    ingredients: [
      { name: 'Iron', amount: '30 mg' },
      { name: 'Folic Acid', amount: '200 mcg' },
      { name: 'Vitamin B12', amount: '200 mcg' },
      { name: 'Vitamin C', amount: '80 mg' },
    ],
    benefits: [
      'Supports normal cognitive function and oxygen transport',
      'Contributes to normal hemoglobin and red blood cell formation (with B12)',
      'Supports normal vascular function and protects cells from oxidative stress (vitamin C)',
      'Supports immune function and cell division (vitamins C, B12, folate)',
      'Free from common side effects — no constipation, no metallic taste, no gastric discomfort',
    ],
    dosage: 'As directed by a healthcare professional.',
    packSize: '30 capsules',
    form: 'Capsule',
    image: '/img/ASDIron.png',
    imageAlt: 'ASD IRON pack — liposomal iron supplement',
    featured: false,
    accent: 'brand',
  },
  {
    slug: 'asd-chelazen',
    name: 'ASD CHELAZEN',
    category: 'Iron Supplement',
    tagline: 'Iron bisglycinate · chelated iron, well-tolerated',
    description:
      'A premium iron bisglycinate supplement designed to combat anemia. Bisglycinate is a chelated form of iron known for excellent absorption and a gentle effect on the digestive system. Combining iron chelation with nano-technology, ASD Chelazen maximizes bioavailability while minimizing GI side effects — ideal for patients seeking a reliable, well-tolerated solution for iron deficiency anemia.',
    ingredients: [
      { name: 'Iron Bisglycinate (as Iron)', amount: '20 mg' },
    ],
    benefits: [
      'Maximizes bioavailability and efficacy through iron chelation and nano-technology',
      'Improves tolerability — ideal for gastric-sensitive patients',
      'Reduces side effects of nausea, gastric upset, and constipation',
      'Bisglycinate protects iron from gastric food interaction',
      'Supports immunity and reduces fatigue caused by iron deficiency anemia (IDA)',
    ],
    dosage: '1 capsule twice daily, or as recommended by a physician.',
    form: 'Capsule',
    image: '/img/ASDChelazen.png',
    imageAlt: 'ASD CHELAZEN pack — iron bisglycinate',
    featured: false,
    accent: 'leaf',
  },
  {
    slug: 'asd-semifer-10mg',
    name: 'ASD Semifer 10 mg',
    category: 'Iron Supplement',
    tagline: 'Liposomal iron for preterm infants & young children',
    description:
      'Targeted at preterm infants, infants, and young children below 3 years old. Indicated for the treatment and prevention of iron deficiency anemia in preterm infants, exclusively breastfed babies, infants in rapid growth phases, and children with low dietary iron intake.',
    ingredients: [
      { name: 'Liposomal Iron', amount: '10 mg per 8 ml vial' },
    ],
    benefits: [
      'Reduces tiredness and fatigue',
      'Supports normal immune function',
      'Supports normal red blood cell and hemoglobin formation',
      'Supports normal cognitive development',
      'Contributes to normal energy-yielding metabolism',
    ],
    dosage: 'Infants 6m–1y: 1 vial daily; Children 1–3y: 1–2 vials daily.',
    form: 'Liposomal vial',
    image: '/img/ASDSemifer10.png',
    imageAlt: 'ASD Semifer 10 mg — liposomal iron for infants',
    featured: false,
    accent: 'brand',
  },
  {
    slug: 'asd-semifer-14mg',
    name: 'ASD Semifer 14 mg',
    category: 'Iron Supplement',
    tagline: 'Liposomal iron for children & adolescents',
    description:
      'Targeted at children from 3 years old and adolescents. Indicated for the treatment and prevention of iron deficiency and iron deficiency anemia in children and adolescents.',
    ingredients: [
      { name: 'Liposomal Iron', amount: '14 mg per 10 ml vial' },
    ],
    benefits: [
      'Reduces tiredness and fatigue',
      'Supports normal immune function',
      'Supports red blood cell and hemoglobin formation',
      'Supports normal cognitive function',
      'Contributes to normal energy-yielding metabolism',
    ],
    dosage: '1 to 2 vials daily depending on individual needs.',
    form: 'Liposomal vial',
    image: '/img/ASDSemifer14.png',
    imageAlt: 'ASD Semifer 14 mg — liposomal iron for children',
    featured: false,
    accent: 'brand',
  },
  {
    slug: 'asd-semifer-40mg',
    name: 'ASD Semifer 40 mg',
    category: 'Iron Supplement',
    tagline: 'Liposomal iron for adults · pregnancy & athletes',
    description:
      'Targeted at adults. Indicated for the prevention and treatment of iron deficiency anemia in adults, especially those with increased iron needs (pregnancy, athletes) or low iron intake (vegetarians).',
    ingredients: [
      { name: 'Liposomal Iron', amount: '40 mg per 10 ml vial' },
    ],
    benefits: [
      'Reduces tiredness and fatigue',
      'Supports normal immune function',
      'Supports red blood cell and hemoglobin formation',
      'Supports normal cognitive and metabolic function',
    ],
    dosage: '1 to 2 vials daily for adults.',
    form: 'Liposomal vial',
    image: '/img/ASDSemifer40.png',
    imageAlt: 'ASD Semifer 40 mg — liposomal iron for adults',
    featured: false,
    accent: 'brand',
  },
  {
    slug: 'asd-magnesium',
    name: 'ASD MAGNESIUM',
    category: 'Minerals',
    tagline: 'First liposomal magnesium in the UAE · 400 mg',
    description:
      'The first liposomal magnesium supplement in the UAE, delivering 400 mg of magnesium per tablet. Premium liposomal technology ensures superior absorption, enhanced efficacy and broad support for overall health and wellness.',
    ingredients: [
      { name: 'Liposomal Magnesium Oxide', amount: '400 mg' },
    ],
    benefits: [
      'Helps stabilize mood and sleep; supports management of anxiety and insomnia',
      'Reduces muscle cramps and spasms; supports smooth-muscle relaxation',
      'Helps with mood swings, irritability, and headaches associated with PMS',
      'Aids calcium and vitamin D metabolism, improving bone strength and healing',
      'Supports migraine management by stabilizing neuronal membranes',
    ],
    dosage: 'As directed by a healthcare professional.',
    form: 'Tablet',
    image: '/img/ASDMagnesium.png',
    imageAlt: 'ASD MAGNESIUM pack — liposomal magnesium 400 mg',
    featured: false,
    accent: 'leaf',
  },
  {
    slug: 'asd-magneflex',
    name: 'ASD MAGNEFLEX',
    category: 'Minerals',
    tagline: 'Magnesium glycerophosphate · gentle, well-absorbed',
    description:
      'The only magnesium supplement in the UAE providing 4 mmol (97 mg) of elemental magnesium per capsule as magnesium glycerophosphate — a gentle, well-absorbed magnesium salt that achieves high absorption within 2–3 hours with strong bioavailability and efficacy. Flexible dosing for both children and adults. Free from artificial colors and gluten.',
    ingredients: [
      { name: 'Magnesium Glycerophosphate', amount: '97 mg elemental Mg (4 mmol)' },
    ],
    benefits: [
      'Muscle: reduces cramps, spasms and twitching',
      'Energy: supports energy levels and reduces tiredness',
      'Bones: supports bone health by assisting proper calcium utilization',
      'Migraine: helps reduce migraine frequency',
      'Sleep & anxiety: helps improve sleep quality and reduce anxiety',
      'Safe: free from artificial colors and gluten',
    ],
    dosage: 'Adults: 1 capsule three times daily. Children: 1 capsule twice daily.',
    form: 'Capsule',
    image: '/img/ASDMagneflex.png',
    imageAlt: 'ASD MAGNEFLEX pack — magnesium glycerophosphate',
    featured: false,
    accent: 'leaf',
  },
  {
    slug: 'asd-carniplex',
    name: 'ASD CARNIPLEX',
    category: 'Specialty Supplement',
    tagline: 'L-Carnitine 600 mg · energy, fertility, recovery',
    description:
      'A premium supplement featuring 600 mg of L-Carnitine per capsule. L-Carnitine plays a central role in energy production and fatty-acid metabolism, supporting overall health, exercise performance, and reproductive wellness.',
    ingredients: [
      { name: 'L-Carnitine', amount: '600 mg' },
    ],
    benefits: [
      'Supports male fertility by improving sperm motility and morphology',
      'Supports female fertility by improving oocyte quality',
      'Helps manage chronic fatigue and improves overall wellness',
      'Improves post-viral fatigue',
      'Supports weight management',
      'Improves lipid profile in hyperlipidemic patients',
      'Boosts stamina and reduces post-exercise fatigue',
    ],
    dosage: 'As directed by a healthcare professional.',
    form: 'Capsule',
    image: '/img/ASDCarneplex.png',
    imageAlt: 'ASD CARNIPLEX pack — L-Carnitine 600 mg',
    featured: false,
    accent: 'leaf',
  },
];

export const productCategories = [
  'All',
  'Vitamins & Minerals',
  'Antioxidants & Minerals',
  'Specialty Supplement',
  'Iron Supplement',
  'Minerals',
] as const;

export type ProductCategory = (typeof productCategories)[number];

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts() {
  return products.filter((p) => p.featured);
}

export function getRelatedProducts(slug: string, limit = 3) {
  const current = getProductBySlug(slug);
  if (!current) return [];
  return products
    .filter((p) => p.slug !== slug)
    .sort((a, b) => {
      const aSame = a.category === current.category ? 0 : 1;
      const bSame = b.category === current.category ? 0 : 1;
      return aSame - bSame;
    })
    .slice(0, limit);
}
