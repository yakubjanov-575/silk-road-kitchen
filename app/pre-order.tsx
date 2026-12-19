import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Colors, Sizing } from '../constants/theme';
import { useApp } from '../context/AppContext';
import {
  computeKitchenStartTime,
  computeOrderSubtotal,
  computePreOrderTotal,
  formatUZS,
} from '../services/bookingService';

export default function PreOrderScreen() {
  const router = useRouter();
  const { draftBooking, cart, updateCartQty, confirmCurrentBooking } = useApp();

  const total = computePreOrderTotal(cart);
  const startCooking = computeKitchenStartTime(draftBooking.time, cart);
  const hasTable = draftBooking.table !== null;

  const handleConfirm = () => {
    const created = confirmCurrentBooking();
    if (created) {
      router.replace('/confirmed');
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 32 }}>
      {hasTable ? (
        <View style={styles.summaryBox}>
          <Text style={styles.summaryTitle}>
            Table #{draftBooking.table?.number} · {draftBooking.date} · {draftBooking.time}
          </Text>
          <Text style={styles.summarySub}>
            {draftBooking.guests} guests · Kitchen starts cooking at {startCooking}
          </Text>
        </View>
      ) : (
        <View style={styles.summaryBox}>
          <Text style={styles.summaryTitle}>No table chosen yet</Text>
          <Text style={styles.summarySub}>
            Choose a date, time and number of guests before you confirm.
          </Text>
        </View>
      )}

      {cart.length === 0 ? (
        <Text style={styles.empty}>
          No dishes pre-ordered yet. Add dishes from the menu so the kitchen can start on time!
        </Text>
      ) : (
        cart.map((item) => (
          <View key={item.menuItem.id} style={styles.card}>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.menuItem.name}</Text>
              <Text style={styles.meta}>
                {formatUZS(item.menuItem.priceUZS)} × {item.quantity}
              </Text>
              <Text style={styles.subtotal}>{formatUZS(computeOrderSubtotal(item))}</Text>
            </View>
            <View style={styles.stepper}>
              <Pressable
                style={styles.stepBtn}
                onPress={() => updateCartQty(item.menuItem.id, -1)}
              >
                <Text style={styles.stepText}>−</Text>
              </Pressable>
              <Text style={styles.qty}>{item.quantity}</Text>
              <Pressable
                style={styles.stepBtn}
                onPress={() => updateCartQty(item.menuItem.id, 1)}
              >
                <Text style={styles.stepText}>+</Text>
              </Pressable>
            </View>
          </View>
        ))
      )}

      <Pressable
        style={styles.secondaryBtn}
        onPress={() => router.push('/(tabs)/menu')}
      >
        <Text style={styles.secondaryBtnText}>+ Add dish from menu</Text>
      </Pressable>

      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>Total</Text>
        <Text style={styles.totalValue}>{formatUZS(total)}</Text>
      </View>

      {hasTable ? (
        <Pressable style={styles.primaryBtn} onPress={handleConfirm}>
          <Text style={styles.primaryBtnText}>Confirm booking</Text>
        </Pressable>
      ) : (
        <Pressable style={styles.primaryBtn} onPress={() => router.push('/book')}>
          <Text style={styles.primaryBtnText}>Choose a table first</Text>
        </Pressable>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: Colors.background },
  summaryBox: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: Colors.primaryLight,
    marginBottom: 18,
  },
  summaryTitle: { fontSize: 17, fontWeight: '800', color: Colors.primary },
  summarySub: { fontSize: 14, color: Colors.text, marginTop: 4 },
  empty: { fontSize: 16, color: Colors.muted, textAlign: 'center', marginVertical: 20 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  name: { fontSize: 17, fontWeight: '700', color: Colors.text },
  meta: { fontSize: 14, color: Colors.muted, marginTop: 3 },
  subtotal: { fontSize: 16, fontWeight: '700', color: Colors.primary, marginTop: 2 },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  stepBtn: {
    width: Sizing.buttonHeight,
    height: Sizing.buttonHeight,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepText: { fontSize: 24, fontWeight: '700', color: Colors.primary },
  qty: { fontSize: 17, fontWeight: '700', minWidth: 18, textAlign: 'center' },
  secondaryBtn: {
    height: Sizing.buttonHeight,
    borderRadius: Sizing.radius,
    borderWidth: 2,
    borderColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    backgroundColor: Colors.card,
  },
  secondaryBtnText: { fontSize: Sizing.buttonFontSize, fontWeight: '700', color: Colors.primary },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 20,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  totalLabel: { fontSize: 20, fontWeight: '700', color: Colors.text },
  totalValue: { fontSize: 22, fontWeight: '800', color: Colors.primary },
  primaryBtn: {
    height: Sizing.buttonHeight,
    borderRadius: Sizing.radius,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnText: { fontSize: Sizing.buttonFontSize, fontWeight: '700', color: '#FFFFFF' },
});
