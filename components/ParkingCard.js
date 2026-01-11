import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

/**
 * Props:
 * - parking   → parking object (name, zone, price, distance, etc.)
 * - navigation → navigation object from React Navigation
 */
export default function ParkingCard({ parking, navigation }) {
  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.8}
      onPress={() =>
        navigation.navigate('ConfirmBooking', { parking })
      }
    >
      {/* Top row: name + zone */}
      <View style={styles.row}>
        <Text style={styles.name}>{parking.name}</Text>
        <Text style={styles.zone}>{parking.zone}</Text>
      </View>

      {/* Meta info */}
      <Text style={styles.meta}>
        Slots: {parking.slots} • ₹{parking.price}/hour
      </Text>

      {/* Distance */}
      <Text style={styles.distance}>
        {parking.distance} km away
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 12,

    // Android shadow
    elevation: 3,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  zone: {
    fontSize: 14,
    fontWeight: '700',
    color: '#22C55E', // green
  },
  meta: {
    marginTop: 6,
    color: '#374151',
    fontWeight: '500',
  },
  distance: {
    marginTop: 4,
    color: '#6B7280',
  },
});
