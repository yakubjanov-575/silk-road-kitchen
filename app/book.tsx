import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Colors, Sizing } from '../constants/theme';
import { useApp } from '../context/AppContext';
import { AVAILABLE_DATES, AVAILABLE_TIMES } from '../data/mockData';
import { findFreeTable, suggestAlternativeTimes } from '../services/bookingService';

export default function BookTableScreen() {
  const router = useRouter();
  const { bookings, draftBooking, setDraftBooking } = useApp();

  const [date, setDate] = useState(draftBooking.date);
  const [time, setTime] = useState(draftBooking.time);
  const [guests, setGuests] = useState(draftBooking.guests);
  const [name, setName] = useState(draftBooking.customer.name);
  const [phone, setPhone] = useState(draftBooking.customer.phone);
  const [altTimes, setAltTimes] = useState<string[]>([]);
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');

  const handleCheck = () => {
    // The kitchen and the manager need a real name and phone number.
    const phoneDigits = phone.replace(/\D/g, '');
    if (name.trim().length < 2) {
      setFormError('Please enter your name.');
      return;
    }
    if (phoneDigits.length < 9) {
      setFormError('Please enter your phone number, e.g. +998 90 123 45 67.');
      return;
    }
    setFormError('');

    const table = findFreeTable(date, time, guests, bookings);
    if (!table) {
      const alts = suggestAlternativeTimes(date, time, guests, bookings);
      setAltTimes(alts);
      setMessage('No free table at that time. Please pick another time:');
      return;
    }
    setAltTimes([]);
    setMessage('');
    setDraftBooking({
      date,
      time,
      guests,
      table,
      customer: {
        name: name.trim(),
        phone: phone.trim(),
      },
    });
    router.push('/pre-order');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 32 }}>
      <Text style={styles.label}>Date</Text>
      <View style={styles.row}>
        {AVAILABLE_DATES.map((d) => (
          <Pressable key={d} style={[styles.pill, date === d && styles.pillActive]} onPress={() => setDate(d)}>
            <Text style={[styles.pillText, date === d && styles.pillTextActive]}>{d}</Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.label}>Time</Text>
      <View style={styles.row}>
        {AVAILABLE_TIMES.map((t) => (
          <Pressable key={t} style={[styles.pill, time === t && styles.pillActive]} onPress={() => setTime(t)}>
            <Text style={[styles.pillText, time === t && styles.pillTextActive]}>{t}</Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.label}>Guests</Text>
      <View style={styles.guestRow}>
        <Pressable style={styles.stepBtn} onPress={() => setGuests((g) => Math.max(1, g - 1))}>
          <Text style={styles.stepText}>−</Text>
        </Pressable>
        <Text style={styles.guestVal}>{guests} guests</Text>
        <Pressable style={styles.stepBtn} onPress={() => setGuests((g) => Math.min(8, g + 1))}>
          <Text style={styles.stepText}>+</Text>
        </Pressable>
      </View>

      <Text style={styles.label}>Your name</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. Ali Karimov"
        placeholderTextColor={Colors.muted}
        value={name}
        onChangeText={setName}
      />

      <Text style={styles.label}>Phone number</Text>
      <TextInput
        style={styles.input}
        placeholder="+998 90 123 45 67"
        placeholderTextColor={Colors.muted}
        keyboardType="phone-pad"
        value={phone}
        onChangeText={setPhone}
      />

      {formError !== '' && (
        <View style={styles.alert}>
          <Text style={styles.alertText}>{formError}</Text>
        </View>
      )}

      {message !== '' && (
        <View style={styles.alert}>
          <Text style={styles.alertText}>{message}</Text>
          <View style={styles.row}>
            {altTimes.map((t) => (
              <Pressable
                key={t}
                style={[styles.pill, time === t && styles.pillActive]}
                onPress={() => setTime(t)}
              >
                <Text style={[styles.pillText, time === t && styles.pillTextActive]}>{t}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      )}

      <Pressable style={styles.primaryBtn} onPress={handleCheck}>
        <Text style={styles.primaryBtnText}>Check availability & continue</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: Colors.background },
  label: { fontSize: 17, fontWeight: '700', color: Colors.text, marginTop: 14, marginBottom: 8 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  pill: {
    paddingHorizontal: 14,
    minHeight: Sizing.buttonHeight,
    justifyContent: 'center',
    borderRadius: 10,
    backgroundColor: Colors.card,
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  pillActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  pillText: { fontSize: 16, fontWeight: '600', color: Colors.text },
  pillTextActive: { color: '#FFFFFF' },
  guestRow: { flexDirection: 'row', alignItems: 'center', gap: 20 },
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
  guestVal: { fontSize: 19, fontWeight: '700', color: Colors.text },
  input: {
    height: Sizing.buttonHeight,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.card,
    paddingHorizontal: 14,
    fontSize: Sizing.buttonFontSize,
  },
  alert: {
    marginTop: 16,
    padding: 14,
    borderRadius: 10,
    backgroundColor: Colors.dangerBg,
  },
  alertText: { color: Colors.danger, fontSize: 15, fontWeight: '600', marginBottom: 8 },
  primaryBtn: {
    marginTop: 24,
    height: Sizing.buttonHeight,
    borderRadius: Sizing.radius,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnText: { fontSize: Sizing.buttonFontSize, fontWeight: '700', color: '#FFFFFF' },
});
