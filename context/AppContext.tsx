import React, { createContext, useContext, useState } from 'react';
import { INITIAL_BOOKINGS } from '../data/mockData';
import { generateBookingCode } from '../services/bookingService';
import { Booking, Customer, MenuItem, OrderItem, Table } from '../types/models';

export interface DraftBooking {
  date: string;
  time: string;
  guests: number;
  table: Table | null;
  customer: Customer;
}

interface AppContextValue {
  bookings: Booking[];
  draftBooking: DraftBooking;
  cart: OrderItem[];
  lastConfirmedId: string | null;
  setDraftBooking: (draft: DraftBooking) => void;
  addToCart: (menuItem: MenuItem, quantity: number) => void;
  updateCartQty: (menuItemId: string, delta: number) => void;
  confirmCurrentBooking: () => Booking | null;
  cancelBooking: (id: string) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>(INITIAL_BOOKINGS);
  const [draftBooking, setDraftBooking] = useState<DraftBooking>({
    date: 'Fri, Dec 18',
    time: '19:00',
    guests: 4,
    table: null,
    customer: { name: '', phone: '' },
  });
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [lastConfirmedId, setLastConfirmedId] = useState<string | null>(null);

  const addToCart = (menuItem: MenuItem, quantity: number) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.menuItem.id === menuItem.id);
      if (existing) {
        return prev.map((i) =>
          i.menuItem.id === menuItem.id
            ? { ...i, quantity: i.quantity + quantity }
            : i
        );
      }
      return [...prev, { menuItem, quantity }];
    });
  };

  const updateCartQty = (menuItemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.menuItem.id === menuItemId
            ? { ...i, quantity: i.quantity + delta }
            : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const confirmCurrentBooking = (): Booking | null => {
    if (!draftBooking.table) return null;
    // Make sure the confirmation code is not already used by another booking.
    let code = generateBookingCode();
    while (bookings.some((b) => b.id === code)) {
      code = generateBookingCode();
    }
    const newBooking: Booking = {
      id: code,
      customer: draftBooking.customer,
      table: draftBooking.table,
      date: draftBooking.date,
      time: draftBooking.time,
      guests: draftBooking.guests,
      status: 'confirmed',
      preOrder:
        cart.length > 0
          ? { items: cart, createdAt: new Date().toISOString() }
          : undefined,
    };
    setBookings((prev) => [newBooking, ...prev]);
    setLastConfirmedId(newBooking.id);
    setCart([]);
    return newBooking;
  };

  const cancelBooking = (id: string) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: 'cancelled' } : b))
    );
  };

  return (
    <AppContext.Provider
      value={{
        bookings,
        draftBooking,
        cart,
        lastConfirmedId,
        setDraftBooking,
        addToCart,
        updateCartQty,
        confirmCurrentBooking,
        cancelBooking,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
