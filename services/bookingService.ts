import { AVAILABLE_TIMES, TABLES } from '../data/mockData';
import { Booking, OrderItem, Table } from '../types/models';

export function formatUZS(amount: number): string {
  return `${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} UZS`;
}

export function isTableFree(
  table: Table,
  date: string,
  time: string,
  bookings: Booking[]
): boolean {
  return !bookings.some(
    (b) =>
      b.status !== 'cancelled' &&
      b.table.number === table.number &&
      b.date === date &&
      b.time === time
  );
}

export function findFreeTable(
  date: string,
  time: string,
  guests: number,
  bookings: Booking[]
): Table | null {
  const suitable = TABLES.filter((t) => t.seats >= guests).sort(
    (a, b) => a.seats - b.seats
  );
  for (const table of suitable) {
    if (isTableFree(table, date, time, bookings)) {
      return table;
    }
  }
  return null;
}

export function suggestAlternativeTimes(
  date: string,
  preferredTime: string,
  guests: number,
  bookings: Booking[]
): string[] {
  return AVAILABLE_TIMES.filter(
    (t) => t !== preferredTime && findFreeTable(date, t, guests, bookings) !== null
  );
}

export function computeOrderSubtotal(item: OrderItem): number {
  return item.menuItem.priceUZS * item.quantity;
}

export function computePreOrderTotal(items: OrderItem[]): number {
  return items.reduce((sum, item) => sum + computeOrderSubtotal(item), 0);
}

export function computeKitchenStartTime(bookingTime: string, items: OrderItem[]): string {
  if (items.length === 0) return bookingTime;
  const maxPrep = Math.max(...items.map((i) => i.menuItem.prepTimeMin));
  const [hStr, mStr] = bookingTime.split(':');
  const totalMin = Number(hStr) * 60 + Number(mStr) - maxPrep;
  const clamped = Math.max(0, totalMin);
  const hh = Math.floor(clamped / 60).toString().padStart(2, '0');
  const mm = (clamped % 60).toString().padStart(2, '0');
  return `${hh}:${mm}`;
}

export function generateBookingCode(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `SRK-${num}`;
}
