import { Coffee, ConciergeBell, Flower2, Waves } from 'lucide-react';

const image = (name) => import.meta.env.BASE_URL + 'photos/' + name + '.jpg';

export const photos = {
  hero: image('hero'),
  heroSmall: image('hero-small'),
  philosophy: image('philosophy'),
  dining: image('dining'),
};

export const navigation = [
  ['Destinations', '#destinations'], ['Transport', '#travel'], ['Rooms', '#rooms'], ['Amenities', '#amenities'], ['Dining', '#dining'], ['Contact', '#location'],
];

export const metrics = [
  ['42', 'Curated Suites'], ['100%', 'Organic Linens'], ['4.9★', 'Guest Rating'],
];

export const rooms = [
  { id: 'studio', name: 'The Mint Leaf Studio', rate: 7900, size: 34, bed: 'Queen bed', guests: 2,
    image: image('studio'), alt: 'Hotel bedroom with an upholstered headboard and a large window',
    description: 'Soft linen, natural oak, and a window seat made for slow mornings.' },
  { id: 'terrace', name: 'The Botanical Terrace Suite', rate: 11900, size: 58, bed: 'King bed', guests: 3,
    image: image('terrace'), alt: 'Hotel suite with warm lighting and a wide bed',
    description: 'A generous suite with a private terrace and space to linger over breakfast.' },
  { id: 'penthouse', name: 'The Mintique Penthouse', rate: 18900, size: 110, bed: 'Two king beds', guests: 4,
    image: image('penthouse'), alt: 'Bright hotel bedroom with a broad headboard and balcony doors',
    description: 'Two bedrooms, a private rooftop terrace, and open views over the canopy.' },
];

export const amenities = [
  { icon: Flower2, name: 'Holistic Spa & Sauna', description: 'Botanical treatments and a cedar sauna.' },
  { icon: Coffee, name: 'Artisanal Matcha Lounge', description: 'Hand-whisked matcha and seasonal pastries.' },
  { icon: Waves, name: 'Infinity Courtyard Pool', description: 'A quiet swim surrounded by tropical greenery.' },
  { icon: ConciergeBell, name: '24/7 Digital Concierge', description: 'Local reservations and guest support, anytime.' },
];

export const testimonials = [
  { name: 'Aice R.', origin: 'Singapore', room: 'Botanical Terrace Suite', quote: 'We planned to spend every day exploring El Nido. By the second morning, we were moving plans around just to have another slow breakfast on the terrace.' },
  { name: 'Jordan L.', origin: 'Melbourne', room: 'Mint Leaf Studio', quote: 'The studio felt like someone had thought about how you actually use a room. The window seat became my favorite spot in Palawan.' },
  { name: 'Sofia M.', origin: 'Lisbon', room: 'Mintique Penthouse', quote: 'We came as a family, and everyone found their own quiet corner. We still talk about those evenings out on the terrace.' },
];


export const contact = {
  email: 'reservations@mintique.info',
  phone: '+63 987 654 3210',
  facebookPage: '',
  facebookSearch: 'https://www.facebook.com/search/pages/?q=Mintique%20Hotel',
};
