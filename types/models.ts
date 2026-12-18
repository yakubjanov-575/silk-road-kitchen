export type BookingStatus = 'requested' | 'confirmed' | 'cancelled';

export interface Customer {
  name: string;
  phone: string;
}

export interface Table {
  number: number;
  seats: number;
}

export type MenuCategory = 'Mains' | 'Salads' | 'Sides' | 'Drinks';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  priceUZS: number;
  prepTimeMin: number;
  description: string;
}

export interface OrderItem {
  menuItem: MenuItem;
  quantity: number;
}

export interface PreOrder {
  items: OrderItem[];
  notes?: string;
  createdAt: string;
}

export interface Booking {
  id: string;
  customer: Customer;
  table: Table;
  date: string;
  time: string;
  guests: number;
  status: BookingStatus;
  preOrder?: PreOrder;
}
