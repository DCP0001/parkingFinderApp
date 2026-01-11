import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useState, useEffect } from 'react';
import * as Location from 'expo-location';

import MapViewComponent from '../components/MapViewComponent';
import ParkingCard from '../components/ParkingCard';
import ZoneFilter from '../components/ZoneFilter';
import parkingData from '../data/parkingData';

export default function DashboardScreen({ navigation }) {
  const [location, setLocation] = useState(null);
  const [zone, setZone] = useState('All');
  const [data, setData] = useState([]);

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') return;

      const pos = await Location.getCurrentPositionAsync({});
      setLocation({
        latitude: pos.coords.latitude,
        longitude: pos.coords.longitude,
      });

      setData(parkingData);
    })();
  }, []);

  const filtered =
    zone === 'All' ? data : data.filter(p => p.zone === zone);

  return (
    <View style={styles.container}>
      {/* Map Section */}
      <MapViewComponent location={location} />

      {/* Header */}
      <Text style={styles.title}>Parking nearby</Text>

      {/* Zone Filter */}
      <ZoneFilter selected={zone} onSelect={setZone} />

      {/* Parking List */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <ParkingCard
            parking={item}
            navigation={navigation}
          />
        )}
      />

      {/* Bottom Action Button */}
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Continue</Text>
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
    marginTop: 10,
    marginBottom: 6,
    color: '#111827',
  },
  button: {
    backgroundColor: '#22C55E',
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginVertical: 10,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 16,
  },
});
