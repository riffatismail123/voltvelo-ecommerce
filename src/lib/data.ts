export interface Product {
  id: string;
  name: string;
  type: 'Electric' | 'Petrol';
  price: number;
  topSpeed: string;
  range: string;
  colors: string[];
  image: string;
  badge?: 'Best Seller' | 'New Arrival' | 'Eco-Friendly';
  specs: {
    battery?: string;
    engine?: string;
    weight: string;
    chargingTime?: string;
  };
}

export const BIKE_DATA: Product[] = [
  {
    id: 'v1',
    name: 'Volt-X Pro',
    type: 'Electric',
    price: 2499,
    topSpeed: '85km/h',
    range: '120km',
    colors: ['#2563eb', '#000000', '#94a3b8'],
    image: '/bikes/volt-x.png',
    badge: 'New Arrival',
    specs: {
      battery: '4.2kWh Lithium-ion',
      weight: '102kg',
      chargingTime: '4 Hours'
    }
  },
  {
    id: 's2',
    name: 'Corsa 500',
    type: 'Petrol',
    price: 4800,
    topSpeed: '180km/h',
    range: '350km (Tank)',
    colors: ['#dc2626', '#000000'],
    image: '/bikes/corsa.png',
    badge: 'Best Seller',
    specs: {
      engine: '499cc Parallel Twin',
      weight: '185kg'
    }
  }
];