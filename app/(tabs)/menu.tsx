import { useRouter } from 'expo-router';
import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors, Sizing } from '../../constants/theme';
import { useApp } from '../../context/AppContext';
import { MENU_ITEMS } from '../../data/mockData';
import { formatUZS } from '../../services/bookingService';
import { MenuCategory } from '../../types/models';

const CATEGORIES: Array<'All' | MenuCategory> = ['All', 'Mains', 'Salads', 'Sides', 'Drinks'];

export default function MenuScreen() {
  const router = useRouter();
  const { cart } = useApp();
  const [selected, setSelected] = useState<'All' | MenuCategory>('All');

  const items = selected === 'All'
    ? MENU_ITEMS
    : MENU_ITEMS.filter((i) => i.category === selected);

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <View style={styles.container}>
      <View style={styles.chips}>
        {CATEGORIES.map((cat) => (
          <Pressable
            key={cat}
            onPress={() => setSelected(cat)}
            style={[styles.chip, selected === cat && styles.chipActive]}
          >
            <Text style={[styles.chipText, selected === cat && styles.chipTextActive]}>
              {cat}
            </Text>
          </Pressable>
        ))}
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 90 }}
        renderItem={({ item }) => (
          <Pressable
            style={styles.card}
            onPress={() => router.push({ pathname: '/dish/[id]', params: { id: item.id } })}
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.meta}>
                {item.category} · {item.prepTimeMin} min prep
              </Text>
              <Text style={styles.price}>{formatUZS(item.priceUZS)}</Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </Pressable>
        )}
      />

      {cartCount > 0 && (
        <Pressable style={styles.cartBar} onPress={() => router.push('/pre-order')}>
          <Text style={styles.cartBarText}>View pre-order ({cartCount})</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: Colors.background },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 14 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  chipActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  chipText: { fontSize: 15, fontWeight: '600', color: Colors.text },
  chipTextActive: { color: '#FFFFFF' },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  name: { fontSize: 18, fontWeight: '700', color: Colors.text },
  meta: { fontSize: 14, color: Colors.muted, marginTop: 2 },
  price: { fontSize: 16, fontWeight: '700', color: Colors.primary, marginTop: 6 },
  chevron: { fontSize: 28, color: Colors.muted, paddingLeft: 8 },
  cartBar: {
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
  cartBarText: { fontSize: Sizing.buttonFontSize, fontWeight: '700', color: '#FFFFFF' },
});
