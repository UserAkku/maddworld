import BrandCard from './BrandCard';

const BRANDS = [
  {
    number: '01',
    name: 'LUNA HAIR CARE',
    tagline: 'Salon Quality. Direct to Consumer.',
    description:
      "We partnered with Luna to bridge the gap between premium salon experiences and everyday accessibility. Through targeted performance marketing and a frictionless digital storefront, we engineered a D2C growth system that scaled their premium haircare line directly to millions.",
    image: '/portfolio/images/lunaimg.jpeg',
    objectPosition: 'center 30%',
  },
  {
    number: '02',
    name: 'BUFF & BAE',
    tagline: "A scent isn't worn. It's remembered.",
    description:
      "A fragrance brand isn't just bottled notes; it's the invisible aura a person leaves behind. We crafted Buff & Bae's identity from the ground up, designing a visual and narrative language that captures the essence of luxury, memory, and undeniable presence.",
    image: '/portfolio/images/buff_baeimg.png',
    objectPosition: 'center 20%',
  },
  {
    number: '03',
    name: 'TWEET INDIA',
    tagline: 'Software for the Supply Chain.',
    description:
      "When healthcare depends on distribution, generic templates don't cut it. We engineered a custom ERP and software ecosystem for Tweet India Pharma, streamlining complex pharmaceutical supply chains. Precision-built systems for scale, compliance, and flawless operational velocity.",
    image: '/portfolio/images/tweetindiaiamdmg.png',
    objectFit: 'contain' as const,
  },
  {
    number: '04',
    name: 'MAISON RIVINA',
    tagline: 'Elevating Everyday Essentials.',
    description:
      "Maison Rivina sets a new standard for premium menswear. From meticulously crafted shirts and trousers to versatile collar t-shirts, we helped build a digital presence and brand identity that embodies refined comfort and timeless style for the modern wardrobe.",
    image: '/portfolio/images/MaisonRivina.png',
    mockup: 'browser' as const,
  },
];

export default function BrandsList() {
  return (
    <section className="bg-black">
      {BRANDS.map((brand, i) => (
        <BrandCard key={brand.number} index={i} {...brand} />
      ))}
    </section>
  );
}
