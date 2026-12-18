import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors, Sizing } from '../../constants/theme';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.brand}>Silk Road Kitchen</Text>
      <View style={styles.hero}>
        <Text style={styles.heroEmoji}>🍚</Text>
        <Text style={styles.heroText}>Authentic Uzbek Family Cuisine</Text>
      </View>

      <Text style={styles.hours}>Open daily 11:00–23:00</Text>
      <Text style={styles.subtitle}>
        Book your table and pre-order plov so dinner is ready when you arrive.
      </Text>

      <Pressable style={styles.primaryBtn} onPress={() => router.push('/book')}>
        <Text style={styles.primaryBtnText}>Book a table</Text>
      </Pressable>

      <Pressable
        style={styles.secondaryBtn}
        onPress={() => router.push('/(tabs)/menu')}
      >
        <Text style={styles.secondaryBtnText}>View menu</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: Colors.background, justifyContent: 'center' },
  brand: { fontSize: 30, fontWeight: '800', color: Colors.text, textAlign: 'center', marginBottom: 18 },
  hero: {
    height: 170,
    borderRadius: 16,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  heroEmoji: { fontSize: 52, marginBottom: 6 },
  heroText: { fontSize: 16, fontWeight: '600', color: Colors.primary },
  hours: { fontSize: 18, fontWeight: '700', color: Colors.text, textAlign: 'center', marginBottom: 6 },
  subtitle: { fontSize: 15, color: Colors.muted, textAlign: 'center', marginBottom: 28, lineHeight: 22 },
  primaryBtn: {
    height: Sizing.buttonHeight,
    borderRadius: Sizing.radius,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  primaryBtnText: { fontSize: Sizing.buttonFontSize, fontWeight: '700', color: '#FFFFFF' },
  secondaryBtn: {
    height: Sizing.buttonHeight,
    borderRadius: Sizing.radius,
    borderWidth: 2,
    borderColor: Colors.primary,
    backgroundColor: Colors.card,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryBtnText: { fontSize: Sizing.buttonFontSize, fontWeight: '700', color: Colors.primary },
});
