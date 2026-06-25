import { SupplierProduct, Order, StoreProduct } from './types';

export const SUPPLIER_PRODUCTS: SupplierProduct[] = [
  {
    id: 'sp_1',
    title: 'AeroRing Titanium Smart Tracker',
    category: 'Electronics',
    supplierName: 'ApexTech Solutions',
    supplierPrice: 45.00,
    suggestedRetailPrice: 119.00,
    description: 'Lightweight titanium smart ring tracking sleep, heart rate, and daily activity. Waterproof up to 50m with a 7-day battery life.',
    imageColor: 'bg-slate-800 text-slate-100',
    iconName: 'Cpu',
    rating: 4.8,
    shippingCost: 4.99,
    estimatedDays: 5
  },
  {
    id: 'sp_2',
    title: 'Lumina Portable Espresso Maker',
    category: 'Kitchen',
    supplierName: 'HomeBrew Co.',
    supplierPrice: 28.50,
    suggestedRetailPrice: 69.99,
    description: 'Handheld, 18-bar pressure espresso maker compatible with ground coffee or pods. Perfect for camping, travel, and office use.',
    imageColor: 'bg-amber-700 text-amber-50',
    iconName: 'Coffee',
    rating: 4.6,
    shippingCost: 3.50,
    estimatedDays: 7
  },
  {
    id: 'sp_3',
    title: 'FlexiGrip Dumbbell Set (Pair)',
    category: 'Fitness',
    supplierName: 'Atlas Gym Supplies',
    supplierPrice: 19.00,
    suggestedRetailPrice: 45.00,
    description: 'Non-slip neoprene coated hexagonal hand weights. Perfect for physical therapy, home workouts, and light cardio training.',
    imageColor: 'bg-indigo-700 text-indigo-50',
    iconName: 'Activity',
    rating: 4.7,
    shippingCost: 8.99,
    estimatedDays: 6
  },
  {
    id: 'sp_4',
    title: 'Minimalist RFID Leather Card Wallet',
    category: 'Accessories',
    supplierName: 'Vanguard Leatherworks',
    supplierPrice: 8.50,
    suggestedRetailPrice: 24.99,
    description: 'Genuine full-grain leather wallet with integrated RFID-blocking technology. Holds up to 8 cards and folded cash bills.',
    imageColor: 'bg-neutral-800 text-neutral-200',
    iconName: 'Wallet',
    rating: 4.9,
    shippingCost: 2.00,
    estimatedDays: 4
  },
  {
    id: 'sp_5',
    title: 'HydroCell Smart Vacuum Flask (750ml)',
    category: 'Fitness',
    supplierName: 'EcoFlask Direct',
    supplierPrice: 12.00,
    suggestedRetailPrice: 34.99,
    description: 'Double-walled stainless steel bottle featuring an LED lid display showing liquid temperature and hydration reminders.',
    imageColor: 'bg-teal-700 text-teal-50',
    iconName: 'Droplet',
    rating: 4.5,
    shippingCost: 3.99,
    estimatedDays: 5
  },
  {
    id: 'sp_6',
    title: 'SolaBeam 10,000mAh Solar Powerbank',
    category: 'Electronics',
    supplierName: 'VoltCharge Labs',
    supplierPrice: 15.50,
    suggestedRetailPrice: 39.99,
    description: 'Eco-friendly portable charger featuring built-in solar panels, dual USB outputs, and a high-intensity dual LED emergency flashlight.',
    imageColor: 'bg-orange-700 text-orange-50',
    iconName: 'Sun',
    rating: 4.4,
    shippingCost: 4.50,
    estimatedDays: 8
  },
  {
    id: 'sp_7',
    title: 'CalmFlow Aromatherapy Diffuser',
    category: 'Home',
    supplierName: 'Aura Home Wellness',
    supplierPrice: 14.00,
    suggestedRetailPrice: 38.00,
    description: 'Ultra-silent ultrasonic cool mist diffuser with 7 rotating LED ambient lights. Features automated dry-burn safety shutoff.',
    imageColor: 'bg-fuchsia-700 text-fuchsia-50',
    iconName: 'Wind',
    rating: 4.7,
    shippingCost: 4.00,
    estimatedDays: 6
  },
  {
    id: 'sp_8',
    title: 'Pro-Focus Blue Light Glasses',
    category: 'Accessories',
    supplierName: 'VisionCraft',
    supplierPrice: 6.00,
    suggestedRetailPrice: 19.99,
    description: 'Sturdy, lightweight polycarbonate frames fitted with advanced lenses that filter blue light emitted from digital displays.',
    imageColor: 'bg-cyan-800 text-cyan-50',
    iconName: 'Eye',
    rating: 4.6,
    shippingCost: 2.50,
    estimatedDays: 4
  }
];

export const MOCK_CUSTOMERS = [
  { name: 'Sarah Jenkins', email: 'sjenkins@gmail.com', street: '742 Evergreen Terrace', city: 'Springfield', state: 'IL', zip: '62704', country: 'United States' },
  { name: 'Liam O’Connor', email: 'liam.oc@outlook.com', street: '12 Dublin Street', city: 'Boston', state: 'MA', zip: '02108', country: 'United States' },
  { name: 'Aiko Tanaka', email: 'aiko_tanaka@yahoo.co.jp', street: '3-12 Shibuya', city: 'Tokyo', state: 'Tokyo', zip: '150-0002', country: 'Japan' },
  { name: 'Michael Peterson', email: 'mpeters@me.com', street: '405 Pine Street', city: 'Seattle', state: 'WA', zip: '98101', country: 'United States' },
  { name: 'Chloe Laurent', email: 'c.laurent@voila.fr', street: '15 Rue de la Paix', city: 'Paris', state: 'IDF', zip: '75002', country: 'France' },
  { name: 'David Smith', email: 'dsmith@gmail.com', street: '88 King Road', city: 'London', state: 'Greater London', zip: 'EC1A 1BB', country: 'United Kingdom' },
  { name: 'Elena Rostova', email: 'elena_rostova@mail.ru', street: '44 Tverskaya St', city: 'Moscow', state: 'Moscow Oblast', zip: '125009', country: 'Russia' },
  { name: 'Carlos Gomez', email: 'cgomez@outlook.es', street: '102 Avenida de la Constitucion', city: 'Madrid', state: 'Madrid', zip: '28001', country: 'Spain' }
];

export function generateRandomOrder(importedProducts: StoreProduct[]): Order | null {
  if (importedProducts.length === 0) return null;

  // Decide how many products in this order (1 or 2)
  const numItems = Math.min(importedProducts.length, Math.random() < 0.75 ? 1 : 2);
  const selectedProducts: StoreProduct[] = [];
  const tempImported = [...importedProducts];

  for (let i = 0; i < numItems; i++) {
    const randomIndex = Math.floor(Math.random() * tempImported.length);
    selectedProducts.push(tempImported[randomIndex]);
    tempImported.splice(randomIndex, 1);
  }

  const items = selectedProducts.map(prod => {
    const quantity = Math.random() < 0.9 ? 1 : 2;
    return {
      productId: prod.id,
      productTitle: prod.title,
      quantity,
      retailPrice: prod.retailPrice,
      supplierPrice: prod.supplierPrice
    };
  });

  const customer = MOCK_CUSTOMERS[Math.floor(Math.random() * MOCK_CUSTOMERS.length)];
  const orderId = 'ORD-' + Math.floor(100000 + Math.random() * 900000);
  
  // Calculate aggregate shipping cost
  // In dropshipping, the supplier charges shipping per item/order, and storefront owner usually charges or absorbs it
  const maxShippingCost = Math.max(...selectedProducts.map(p => p.shippingCost));
  
  const totalRetailPaid = items.reduce((acc, item) => acc + (item.retailPrice * item.quantity), 0);
  const totalSupplierCost = items.reduce((acc, item) => acc + (item.supplierPrice * item.quantity), 0);

  return {
    id: orderId,
    orderNumber: orderId,
    orderDate: new Date().toISOString(),
    customerName: customer.name,
    customerEmail: customer.email,
    shippingAddress: {
      street: customer.street,
      city: customer.city,
      state: customer.state,
      zipCode: customer.zip,
      country: customer.country
    },
    items,
    totalRetailPaid,
    totalSupplierCost,
    shippingCost: maxShippingCost,
    status: 'awaiting_fulfillment'
  };
}
