export type Earbud = {
  id: string;
  name: string;
  brand: string;
  price: number;
  imageId: string;
  rating: number;
  features: string[];
};

export const earbuds: Earbud[] = [
  { id: '1', name: 'Flowy Audio 1', brand: 'AudioWave', price: 89.99, imageId: 'earbud-1', rating: 4.5, features: ['Noise Cancellation', '30-hour Battery', 'Water Resistant'] },
  { id: '2', name: 'Sonic Lite', brand: 'SonicBloom', price: 49.99, imageId: 'earbud-2', rating: 4.2, features: ['Lightweight', '20-hour Battery', 'Quick-Pair'] },
  { id: '3', name: 'Gamer Pro X', brand: 'GameOn', price: 149.99, imageId: 'earbud-3', rating: 4.8, features: ['Low Latency', 'Surround Sound', 'Detachable Mic'] },
  { id: '4', name: 'ConnectBuds 2', brand: 'ConnectX', price: 129.99, imageId: 'earbud-4', rating: 4.6, features: ['Seamless Connectivity', 'Crystal-clear Calls', 'Wireless Charging'] },
  { id: '5', name: 'Studio Monitor v2', brand: 'AudioWave', price: 299.99, imageId: 'earbud-5', rating: 4.9, features: ['High-Fidelity Audio', 'Pro-grade Sound', 'Comfort Fit'] },
  { id: '6', name: 'Active Air', brand: 'SonicBloom', price: 79.99, imageId: 'earbud-6', rating: 4.3, features: ['Sweatproof', 'Secure Fit', 'Vibrant Sound'] },
  { id: '7', name: 'SportHook Pro', brand: 'ConnectX', price: 99.99, imageId: 'earbud-7', rating: 4.4, features: ['Over-ear Hook', '40-hour Battery', 'Bass Boost'] },
  { id: '8', name: 'Basic Buds', brand: 'GameOn', price: 29.99, imageId: 'earbud-8', rating: 3.9, features: ['Wired', 'Reliable', 'In-line Mic'] },
];

export const brands = [...new Set(earbuds.map(e => e.brand))];
