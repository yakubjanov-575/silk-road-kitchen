import { useRouter } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors, Sizing } from '../../constants/theme';
import { useApp } from '../../context/AppContext';
import {
  computeKitchenStartTime,
  computePreOrderTotal,
  formatUZS,
} from '../../services/bookingService';

export default function MyBookingsScreen() {
  const router = useRouter();
  const { bookings, cancelBooking } = useApp();

  return (
    <View style={styles.container}>
      <FlatList
        data={bookings}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 90 }}
        renderItem={({ item }) => {
          const preItems = item.preOrder?.items ?? [];
          const total = computePreOrderTotal(preItems);
          const cookAt = computeKitchenStartTime(item.time, preItems);
          const isCancelled = item.status === 'cancelled';

          return (
            <View style={[styles.card, isCancelled && styles.cardCancelled]}>
              <View style={styles.topRow}>
                <Text style={styles.date}>{item.date} · {item.time}</Text>
                <View style={[styles.badge, isCancelled ? styles.badgeCancel : styles.badgeOk]}>
                  <Text style={isCancelled ? styles.badgeCancelText : styles.badgeOkText}>
                    {item.status.toUpperCase()}
                  </Text>
                </View>
              </View>
              <Text style={styles.meta}>
                Table #{item.table.number} · {item.guests} guests · #{item.id}
              </Text>
              {preItems.length > 0 ? (
                <Text style={styles.preOrder}>
                  Pre-order: {preItems.map((i) => `${i.quantity}× ${i.menuItem.name}`).join(', ')} ({formatUZS(total)} · cook at {cookAt})
                </Text>
              ) : (
                <Text style={styles.meta}>No pre-order</Text>
              )}

              {!isCancelled && (
                <Pressable style={styles.cancelBtn} onPress={() => cancelBooking(item.id)}>
                  <Text style={styles.cancelBtnText}>Cancel booking</Text>
                </Pressable>
              )}
            </View>
          );
        }}
      />

      <Pressable style={styles.primaryBtn} onPress={() => router.push('/book')}>
        <Text style={styles.primaryBtnText}>+ New booking</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: Colors.background },
  card: {
    backgroundColor: Colors.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cardCancelled: { opacity: 0.7 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  date: { fontSize: 18, fontWeight: '800', color: Colors.text },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  badgeOk: { backgroundColor: Colors.successBg },
  badgeCancel: { backgroundColor: Colors.dangerBg },
  badgeOkText: { fontSize: 12, fontWeight: '700', color: Colors.success },
  badgeCancelText: { fontSize: 12, fontWeight: '700', color: Colors.danger },
  meta: { fontSize: 15, color: Colors.muted, marginBottom: 4 },
  preOrder: { fontSize: 15, color: Colors.text, marginTop: 4, marginBottom: 8 },
  cancelBtn: {
    marginTop: 8,
    height: Sizing.buttonHeight,
    borderRadius: Sizing.radius,
    borderWidth: 2,
    borderColor: Colors.danger,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelBtnText: { fontSize: Sizing.buttonFontSize, fontWeight: '700', color: Colors.danger },
  primaryBtn: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 16,
    height: Sizing.buttonHeight,
    borderRadius: Sizing.radius,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnText: { fontSize: Sizing.buttonFontSize, fontWeight: '700', color: '#FFFFFF' },
});
