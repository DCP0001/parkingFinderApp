import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function ConfirmBookingScreen({ route, navigation }) {
  const { parking } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Confirm Booking</Text>

      <View style={styles.card}>
        <Text style={styles.name}>{parking.name}</Text>

        <View style={styles.row}>
          <Text style={styles.label}>Zone</Text>
          <Text style={styles.value}>{parking.zone}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Slots</Text>
          <Text style={styles.value}>{parking.slots}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Price</Text>
          <Text style={styles.value}>₹{parking.price} / hour</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Distance</Text>
          <Text style={styles.value}>{parking.distance} km</Text>
        </View>
      </View>

      <TouchableOpacity
  style={styles.button}
  onPress={() => navigation.navigate('BookingSuccess')}
>
  <Text style={styles.buttonText}>Confirm</Text>
</TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    elevation: 3,
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 6,
  },
  label: {
    color: '#6B7280',
    fontWeight: '600',
  },
  value: {
    fontWeight: '700',
    color: '#111827',
  },
  button: {
    marginTop: 'auto',
    backgroundColor: '#22C55E',
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 16,
  },
});
