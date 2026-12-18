import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors, Sizing } from '../constants/theme';
import { useApp } from '../context/AppContext';
import {
  computeKitchenStartTime,
  computePreOrderTotal,
  formatUZS,
} from '../services/bookingService';

export default function BookingConfirmedScreen() {
  const router = useRouter();
  const { bookings, lastConfirmedId } = useApp();

  const booking = bookings.find((b) => b.id === lastConfirmedId) ?? bookings[0];
  const items = booking?.preOrder?.items ?? [];
  const total = computePreOrderTotal(items);
  const startCooking = booking
    ? computeKitchenStartTime(booking.time, items)
    : '';

  return (
    <View style={styles.container}>
      <View style={styles.checkCircle}>
        <Text style={styles.check}>✓</Text>
      </View>
      <Text style={styles.title}>Booking Confirmed!</Text>
      <Text style={styles.code}>Code: #{booking?.id}</Text>

      {booking && (
        <View style={styles.card}>
          <Text style={styles.row}>Date & Time: {booking.date} · {booking.time}</Text>
          <Text style={styles.row}>Table: #{booking.table.number} ({booking.guests} guests)</Text>
          <Text style={styles.row}>
            Pre-order: {items.length > 0 ? items.map((i) => `${i.quantity}× ${i.menuItem.name}`).join(', ') : 'None'}
          </Text>
          {items.length > 0 && (
            <>
              <Text style={styles.row}>Kitchen starts: {startCooking}</Text>
              <Text style={styles.total}>Total: {formatUZS(total)}</Text>
            </>
          )}
        </View>
      )}

      <Pressable style={styles.primaryBtn} onPress={() => router.replace('/(tabs)/bookings')}>
        <Text style={styles.primaryBtnText}>View my bookings</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: Colors.background, justifyContent: 'center' },
  checkCircle: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: Colors.successBg,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 16,
  },
  check: { fontSize: 44, fontWeight: '800', color: Colors.success },
  title: { fontSize: 28, fontWeight: '800', color: Colors.text, textAlign: 'center' },
  code: { fontSize: 18, fontWeight: '700', color: Colors.primary, textAlign: 'center', marginTop: 4, marginBottom: 20 },
  card: {
    backgroundColor: Colors.card,
    borderRadius: 14,
    padding: 18,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 24,
  },
  row: { fontSize: 16, color: Colors.text, marginBottom: 8 },
  total: { fontSize: 19, fontWeight: '800', color: Colors.primary, marginTop: 6 },
  primaryBtn: {
    height: Sizing.buttonHeight,
    borderRadius: Sizing.radius,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnText: { fontSize: Sizing.buttonFontSize, fontWeight: '700', color: '#FFFFFF' },
});
