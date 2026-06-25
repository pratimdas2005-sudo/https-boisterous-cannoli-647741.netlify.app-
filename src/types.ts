export interface SupplierProduct {
  id: string;
  title: string;
  category: string;
  supplierName: string;
  supplierPrice: number; // Wholesale cost
  suggestedRetailPrice: number;
  description: string;
  imageColor: string; // Tailind bg color class for nice visual display
  iconName: string; // Lucide icon identifier
  rating: number;
  shippingCost: number;
  estimatedDays: number;
}

export interface StoreProduct extends SupplierProduct {
  retailPrice: number; // User-defined price
  isImported: boolean;
}

export interface OrderItem {
  productId: string;
  productTitle: string;
  quantity: number;
  retailPrice: number; // Price customer paid
  supplierPrice: number; // Wholesale cost we pay
}

export interface ShippingAddress {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export type OrderStatus = 'awaiting_fulfillment' | 'processing' | 'shipped' | 'delivered';

export interface Order {
  id: string;
  orderNumber: string;
  orderDate: string;
  customerName: string;
  customerEmail: string;
  shippingAddress: ShippingAddress;
  items: OrderItem[];
  totalRetailPaid: number;
  totalSupplierCost: number;
  shippingCost: number;
  status: OrderStatus;
  trackingNumber?: string;
}

export interface Transaction {
  id: string;
  date: string;
  type: 'sale' | 'supplier_payment';
  amount: number;
  description: string;
  orderId: string;
}

export interface StoreStats {
  balance: number;
  totalRevenue: number;
  totalCOGS: number; // Cost of Goods Sold (Wholesale + Shipping)
  totalProfit: number;
}
