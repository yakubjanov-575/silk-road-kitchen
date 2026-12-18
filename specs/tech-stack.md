# Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Language | TypeScript | Types catch mistakes early and match the UML class diagram cleanly |
| Framework | React Native with **Expo** | One codebase for Android and iPhone (Aziza's requirement) |
| Navigation | Expo Router (file-based, tabs + stack) | Standard navigation included in Expo |
| Data | Mock data in `data/mockData.ts`, no server yet | Keeps MVP simple for a first-year project; easy to replace with an API later |
| Saving bookings | React Context + AsyncStorage-ready structure | Simple in-memory state with clean persistence hook; persists during session |
| Styling | React Native `StyleSheet` | Zero extra dependencies; warm Silk Road palette (terracotta `#9A3412`, cream `#FFFBEB`, charcoal `#1F2937`), buttons ≥ 56 px tall, 18 pt text |

## Data model
Follows `docs/uml/class-diagram.png`:
- `Customer`: `name: string`, `phone: string`
- `BookingStatus`: `'requested' | 'confirmed' | 'cancelled'`
- `Table`: `number: number`, `seats: number`, `isFree(date, time)`
- `MenuItem`: `id: string`, `name: string`, `category: string`, `priceUZS: number`, `prepTimeMin: number`, `description: string`
- `OrderItem`: `menuItem: MenuItem`, `quantity: number`, `subtotal()`
- `PreOrder`: `items: OrderItem[]`, `notes?: string`, `createdAt: string`, `total()`, `kitchenStartTime(bookingTime)`
- `Booking`: `id: string`, `customer: Customer`, `table: Table`, `date: string`, `time: string`, `guests: number`, `status: BookingStatus`, `preOrder?: PreOrder`

## Running the app
- `npm install`
- `npx expo start`, then scan the QR code with Expo Go or press `w` for web.

## What we are not using
- No backend server or cloud database in v1
- No payment SDK
- No third-party UI component libraries
