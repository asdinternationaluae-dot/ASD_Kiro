export type Product = {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  ingredients: string[];
  benefits: string[];
  form: string;
  featured: boolean;
  accent: 'cyan' | 'mint' | 'navy';
};

export const products: Product[] = [
  {
    slug: 'asd-sustained-vit',
    name: 'ASD SUSTAINED VIT',
    category: 'Vitamins & Minerals',
    tagline: '20 essential vitamins & minerals, sustained-release',
    description:
      'A comprehensive multi-nutrient formula engineered with patented sustained-release technology so your body absorbs nutrients steadily across the day, not all at once.',
    ingredients: [
      'Vitamin A, B-complex, C, D3, E, K',
      'Zinc, Magnesium, Selenium',
      'Iron (chelated)',
      'Iodine, Copper, Chromium',
    ],
    benefits: [
      'Steady 8-hour nutrient release',
      'Improved cellular bioavailability',
      'Reduced gastric load',
    ],
    form: 'Sustained-release tablet',
    featured: true,
    accent: 'cyan',
  },
  {
    slug: 'zinco-q10',
    name: 'Zinco Q10',
    category: 'Antioxidants & Minerals',
    tagline: 'Patent dual-defense: Zinc + Coenzyme Q10',
    description:
      'A patented formula combining bioavailable Zinc with Coenzyme Q10 for synergistic mitochondrial support and a potent dual antioxidant defense.',
    ingredients: ['Zinc bisglycinate', 'Coenzyme Q10 (ubiquinone)', 'Vitamin E'],
    benefits: [
      'Mitochondrial energy support',
      'Cellular antioxidant defense',
      'Immune modulation',
    ],
    form: 'Soft-gel capsule',
    featured: true,
    accent: 'mint',
  },
  {
    slug: 'inpro',
    name: 'INPRO',
    category: 'Specialty Supplement',
    tagline: 'Lactoferrin + Hyaluronic Acid suppository',
    description:
      'A targeted rectal suppository combining Lactoferrin and Hyaluronic Acid with antibacterial and anti-inflammatory action for localized therapeutic effect.',
    ingredients: ['Lactoferrin', 'Hyaluronic acid', 'Lipid base'],
    benefits: [
      'Antibacterial action',
      'Anti-inflammatory effect',
      'Localized targeted delivery',
    ],
    form: 'Rectal suppository',
    featured: true,
    accent: 'navy',
  },
  {
    slug: 'asd-iron',
    name: 'ASD Iron',
    category: 'Minerals',
    tagline: 'Chelated iron, gentle on the gut',
    description:
      'Highly bioavailable chelated iron designed to support healthy hemoglobin levels without the gastrointestinal side effects of conventional iron salts.',
    ingredients: ['Iron bisglycinate', 'Vitamin C', 'Folate', 'Vitamin B12'],
    benefits: [
      'Improved iron absorption',
      'Gentler on the stomach',
      'Supports red blood cell formation',
    ],
    form: 'Capsule',
    featured: false,
    accent: 'cyan',
  },
  {
    slug: 'asd-magnesium',
    name: 'ASD Magnesium',
    category: 'Minerals',
    tagline: 'Triple-form magnesium for full-body support',
    description:
      'A triple-form magnesium blend formulated for muscle, nervous system, and cardiovascular support with excellent absorption.',
    ingredients: [
      'Magnesium citrate',
      'Magnesium glycinate',
      'Magnesium malate',
    ],
    benefits: [
      'Muscle relaxation',
      'Nervous system support',
      'Energy metabolism',
    ],
    form: 'Tablet',
    featured: false,
    accent: 'mint',
  },
  {
    slug: 'asd-carniplex',
    name: 'ASD Carniplex',
    category: 'Sports & Energy',
    tagline: 'L-Carnitine complex for energy & endurance',
    description:
      'An L-Carnitine complex engineered to support fatty-acid metabolism, endurance and recovery for active adults and athletes.',
    ingredients: ['L-Carnitine tartrate', 'Acetyl-L-Carnitine', 'B vitamins'],
    benefits: [
      'Fatty acid utilization',
      'Endurance support',
      'Faster recovery',
    ],
    form: 'Sachet',
    featured: false,
    accent: 'navy',
  },
  {
    slug: 'asd-magneflex',
    name: 'ASD Magneflex',
    category: 'Joint & Mobility',
    tagline: 'Joint, cartilage & mobility complex',
    description:
      'A targeted joint-mobility complex combining glucosamine, chondroitin and magnesium for cartilage support and flexibility.',
    ingredients: ['Glucosamine sulfate', 'Chondroitin', 'Magnesium', 'MSM'],
    benefits: [
      'Cartilage support',
      'Joint mobility',
      'Reduces stiffness',
    ],
    form: 'Tablet',
    featured: false,
    accent: 'cyan',
  },
];

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts() {
  return products.filter((p) => p.featured);
}
