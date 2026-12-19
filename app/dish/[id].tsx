import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors, Sizing } from '../../constants/theme';
import { useApp } from '../../context/AppContext';
import { MENU_ITEMS } from '../../data/mockData';
import { formatUZS } from '../../services/bookingService';

export default function DishDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { addToCart } = useApp();
  const [qty, setQty] = useState(1);

  const dish = MENU_ITEMS.find((i) => i.id === id);
  if (!dish) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Dish not found</Text>
      </View>
    );
  }

  const handleAdd = () => {
    addToCart(dish, qty);
    router.back();
  };

  return (
    <View style={styles.container}>
      <View style={styles.photoBox}>
        <Text style={{ fontSize: 48 }}>🍽️</Text>
      </View>
      <Text style={styles.title}>{dish.name}</Text>
      <Text style={styles.price}>{formatUZS(dish.priceUZS)}</Text>
      <Text style={styles.meta}>
        Category: {dish.category}  ·  Prep time: {dish.prepTimeMin} min
      </Text>
      <Text style={styles.desc}>{dish.description}</Text>

      <View style={styles.qtyRow}>
        <Text style={styles.qtyLabel}>Quantity</Text>
        <View style={styles.stepper}>
          <Pressable style={styles.stepBtn} onPress={() => setQty((q) => Math.max(1, q - 1))}>
            <Text style={styles.stepText}>−</Text>
          </Pressable>
          <Text style={styles.qtyValue}>{qty}</Text>
          <Pressable style={styles.stepBtn} onPress={() => setQty((q) => q + 1)}>
            <Text style={styles.stepText}>+</Text>
          </Pressable>
        </View>
      </View>

      <Pressable style={styles.primaryBtn} onPress={handleAdd}>
        <Text style={styles.primaryBtnText}>
          Add to pre-order · {formatUZS(dish.priceUZS * qty)}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: Colors.background },
  photoBox: {
    height: 180,
    borderRadius: 16,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  title: { fontSize: 26, fontWeight: '800', color: Colors.text },
  price: { fontSize: 22, fontWeight: '700', color: Colors.primary, marginTop: 4 },
  meta: { fontSize: 15, color: Colors.muted, marginTop: 6, marginBottom: 14 },
  desc: { fontSize: 16, color: Colors.text, lineHeight: 24, marginBottom: 24 },
  qtyRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  qtyLabel: { fontSize: 18, fontWeight: '700', color: Colors.text },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  stepBtn: {
    width: Sizing.buttonHeight,
    height: Sizing.buttonHeight,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.card,
  },
  stepText: { fontSize: 24, fontWeight: '700', color: Colors.primary },
  qtyValue: { fontSize: 20, fontWeight: '800', color: Colors.text, minWidth: 24, textAlign: 'center' },
  primaryBtn: {
    height: Sizing.buttonHeight,
    borderRadius: Sizing.radius,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnText: { fontSize: Sizing.buttonFontSize, fontWeight: '700', color: '#FFFFFF' },
});
