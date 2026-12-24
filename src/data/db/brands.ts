import { Brand } from '../../types/database';

/*
================================================================================
DRIVEIQ — COMPLETE MANUFACTURER DIRECTORY (23 INDIAN-MARKET BRANDS)
================================================================================
Admins can add additional manufacturers at runtime via /admin -> Manufacturers.
================================================================================
*/

export const BRANDS_DB: Brand[] = [
  {
    id: 'brand-maruti',
    name: 'Maruti Suzuki',
    slug: 'maruti-suzuki',
    shortCode: 'MS',
    brandColor: '#1E40AF',
    country: 'Japan / India',
    description: 'India’s largest passenger vehicle maker, renowned for fuel economy, reliability, and nationwide service footprint.',
    website: 'https://www.marutisuzuki.com',
    active: true
  },
  {
    id: 'brand-hyundai',
    name: 'Hyundai',
    slug: 'hyundai',
    shortCode: 'HY',
    brandColor: '#002C5F',
    country: 'South Korea',
    description: 'Second-largest car maker in India, famous for feature-rich tech, refined engines, and plush ride quality.',
    website: 'https://www.hyundai.com/in',
    active: true
  },
  {
    id: 'brand-tata',
    name: 'Tata Motors',
    slug: 'tata',
    shortCode: 'TM',
    brandColor: '#2563EB',
    country: 'India',
    description: 'India’s leading automotive manufacturer, pioneering 5-star GNCAP/Bharat NCAP crash safety and EV electrification.',
    website: 'https://cars.tatamotors.com',
    active: true
  },
  {
    id: 'brand-mahindra',
    name: 'Mahindra',
    slug: 'mahindra',
    shortCode: 'M&M',
    brandColor: '#DC2626',
    country: 'India',
    description: 'Premier SUV maker renowned for high-performance mHawk/mStallion engines, rugged 4x4 capability, and born-electric SUVs.',
    website: 'https://auto.mahindra.com',
    active: true
  },
  {
    id: 'brand-kia',
    name: 'Kia',
    slug: 'kia',
    shortCode: 'KIA',
    brandColor: '#B91C1C',
    country: 'South Korea',
    description: 'Delivers cutting-edge design, high-performance turbo petrol powertrains, and segment-leading connected technology.',
    website: 'https://www.kia.com/in',
    active: true
  },
  {
    id: 'brand-toyota',
    name: 'Toyota',
    slug: 'toyota',
    shortCode: 'TY',
    brandColor: '#EF4444',
    country: 'Japan',
    description: 'Global leader in hybrid technology, legendary reliability, bulletproof durability, and premium resale value.',
    website: 'https://www.toyotabharat.com',
    active: true
  },
  {
    id: 'brand-honda',
    name: 'Honda',
    slug: 'honda',
    shortCode: 'HO',
    brandColor: '#E11D48',
    country: 'Japan',
    description: 'Renowned for engineering excellence, silky smooth i-VTEC petrol powertrains, and executive comfort.',
    website: 'https://www.hondacarindia.com',
    active: true
  },
  {
    id: 'brand-volkswagen',
    name: 'Volkswagen',
    slug: 'volkswagen',
    shortCode: 'VW',
    brandColor: '#0284C7',
    country: 'Germany',
    description: 'German precision engineering, punchy TSI turbo petrol engines, 5-Star safety, and engaging driving dynamics.',
    website: 'https://www.volkswagen.co.in',
    active: true
  },
  {
    id: 'brand-skoda',
    name: 'Skoda',
    slug: 'skoda',
    shortCode: 'SK',
    brandColor: '#16A34A',
    country: 'Czech Republic / Germany',
    description: 'Simply Clever Czech automotive engineering with premium cabin quality, TSI performance, and 5-Star safety.',
    website: 'https://www.skoda-auto.co.in',
    active: true
  },
  {
    id: 'brand-renault',
    name: 'Renault',
    slug: 'renault',
    shortCode: 'RN',
    brandColor: '#CA8A04',
    country: 'France',
    description: 'French automotive brand providing smart space utilization, distinctive styling, and accessible urban mobility.',
    website: 'https://www.renault.co.in',
    active: true
  },
  {
    id: 'brand-nissan',
    name: 'Nissan',
    slug: 'nissan',
    shortCode: 'NS',
    brandColor: '#991B1B',
    country: 'Japan',
    description: 'Japanese automotive innovator famous for high-value compact SUVs and global crossover engineering.',
    website: 'https://www.nissan.in',
    active: true
  },
  {
    id: 'brand-mg',
    name: 'MG Motor',
    slug: 'mg',
    shortCode: 'MG',
    brandColor: '#D97706',
    country: 'UK / China',
    description: 'Pioneered the Internet SUV segment in India, leading innovation in connected tech and urban electric mobility.',
    website: 'https://www.mgmotor.co.in',
    active: true
  },
  {
    id: 'brand-jeep',
    name: 'Jeep',
    slug: 'jeep',
    shortCode: 'JP',
    brandColor: '#15803D',
    country: 'USA',
    description: 'Legendary American 4x4 off-road capability, premium rugged SUV styling, and Trailhawk engineering.',
    website: 'https://www.jeep-india.com',
    active: true
  },
  {
    id: 'brand-citroen',
    name: 'Citroën',
    slug: 'citroen',
    shortCode: 'CT',
    brandColor: '#DC2626',
    country: 'France',
    description: 'Famous for Advanced Comfort suspension, unique progressive styling, and accessible urban mobility.',
    website: 'https://www.citroen.in',
    active: true
  },
  {
    id: 'brand-byd',
    name: 'BYD',
    slug: 'byd',
    shortCode: 'BYD',
    brandColor: '#0EA5E9',
    country: 'China',
    description: 'Global EV leader featuring revolutionary Blade Battery tech, e-Platform 3.0, and ultra-fast charging.',
    website: 'https://bydautoindia.com',
    active: true
  },
  {
    id: 'brand-bmw',
    name: 'BMW',
    slug: 'bmw',
    shortCode: 'BMW',
    brandColor: '#2563EB',
    country: 'Germany',
    description: 'The Ultimate Driving Machine — German luxury sport performance, xDrive AWD, and electric i-series.',
    website: 'https://www.bmw.in',
    active: true
  },
  {
    id: 'brand-mercedes',
    name: 'Mercedes-Benz',
    slug: 'mercedes-benz',
    shortCode: 'MB',
    brandColor: '#64748B',
    country: 'Germany',
    description: 'The pinnacle of luxury automotive engineering, MBUX hyperscreens, plush comfort, and EQ electric lineup.',
    website: 'https://www.mercedes-benz.co.in',
    active: true
  },
  {
    id: 'brand-audi',
    name: 'Audi',
    slug: 'audi',
    shortCode: 'AU',
    brandColor: '#475569',
    country: 'Germany',
    description: 'Progressive German luxury marque known for quattro AWD, Matrix LED lighting, and refined TFSI/e-tron models.',
    website: 'https://www.audi.in',
    active: true
  },
  {
    id: 'brand-volvo',
    name: 'Volvo',
    slug: 'volvo',
    shortCode: 'VO',
    brandColor: '#0369A1',
    country: 'Sweden',
    description: 'Scandinavian safety pioneer offering minimalist interiors, mild-hybrid refinement, and pure electric EX/EC models.',
    website: 'https://www.volvocars.com/in',
    active: true
  },
  {
    id: 'brand-lexus',
    name: 'Lexus',
    slug: 'lexus',
    shortCode: 'LX',
    brandColor: '#334155',
    country: 'Japan',
    description: 'Japanese luxury craftsmanship famed for self-charging hybrids, whisper-quiet cabins, and unmatched reliability.',
    website: 'https://www.lexusindia.co.in',
    active: true
  },
  {
    id: 'brand-porsche',
    name: 'Porsche',
    slug: 'porsche',
    shortCode: 'PR',
    brandColor: '#B45309',
    country: 'Germany',
    description: 'Iconic sports car and luxury performance SUV builder with track-honed chassis engineering and Taycan EV tech.',
    website: 'https://www.porsche.com/india',
    active: true
  },
  {
    id: 'brand-mini',
    name: 'MINI',
    slug: 'mini',
    shortCode: 'MN',
    brandColor: '#0F766E',
    country: 'UK / Germany',
    description: 'Distinctive compact luxury icons blending go-kart handling, retro-modern design, and customizable cabins.',
    website: 'https://www.mini.in',
    active: true
  },
  {
    id: 'brand-land-rover',
    name: 'Land Rover',
    slug: 'land-rover',
    shortCode: 'LR',
    brandColor: '#166534',
    country: 'UK / India',
    description: 'Flagship British luxury SUV specialists encompassing Defender, Discovery, and Range Rover all-terrain icons.',
    website: 'https://www.landrover.in',
    active: true
  }
];
