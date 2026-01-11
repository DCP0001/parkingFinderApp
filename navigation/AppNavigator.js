import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import DashboardScreen from '../screens/DashboardScreen';
import ParkingDetailScreen from '../screens/ParkingDetailScreen';
import ConfirmBookingScreen from '../screens/ConfirmBookingScreen';
import BookingSuccessScreen from '../screens/BookingSuccessScreen';


const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Dashboard">
        <Stack.Screen
          name="Dashboard"
          component={DashboardScreen}
          options={{ title: 'Nearby Parking' }}
        />

        <Stack.Screen
          name="ParkingDetails"
          component={ParkingDetailScreen}
          options={{ title: 'Parking Details' }}
        />

        {/* ✅ THIS IS THE MISSING SCREEN */}
        <Stack.Screen
          name="ConfirmBooking"
          component={ConfirmBookingScreen}
          options={{ title: 'Confirm Booking' }}
        />

        <Stack.Screen
          name="BookingSuccess"
          component={BookingSuccessScreen}
        options={{ headerShown: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
