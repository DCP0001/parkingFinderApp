import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const ZONES = ['All', 'Zone A', 'Zone B', 'Zone C'];

export default function ZoneFilter({ selected, onSelect }) {
  return (
    <View style={styles.container}>
      {ZONES.map(zone => (
        <TouchableOpacity
          key={zone}
          style={[
            styles.chip,
            selected === zone && styles.activeChip,
          ]}
          onPress={() => onSelect(zone)}
        >
          <Text
            style={[
              styles.text,
              selected === zone && styles.activeText,
            ]}
          >
            {zone}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginVertical: 10,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: '#E5E7EB',
    marginRight: 8,
  },
  activeChip: {
    backgroundColor: '#22C55E',
  },
  text: {
    fontWeight: '600',
    color: '#111827',
  },
  activeText: {
    color: '#fff',
  },
});
