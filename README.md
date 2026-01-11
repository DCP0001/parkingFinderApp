# 🚗 Nearby Parking Space Finder Mobile App

A mobile application that helps users find **nearby parking spaces** based on their **real-time location**, view parking details, and confirm a booking.  
Built using **React Native with Expo**.

---

## 📱 Features

- 📍 Real-time GPS location detection
- 🗺️ Map view showing current user location
- 🅿️ List of nearby parking spaces
- 🧭 Zone-based parking filtering (Zone A, B, C)
- 📏 Distance calculation from user location
- 💰 Parking price and slot availability
- ✅ Booking confirmation flow
- 🎉 Booking success screen
- 📦 APK build using Expo EAS (no Android Studio required)

---

## 🛠️ Tech Stack

- **Frontend:** React Native
- **Framework:** Expo
- **Language:** JavaScript
- **Navigation:** React Navigation (Stack Navigator)
- **Location Services:** Expo Location API
- **Maps:** Google Maps (WebView)
- **Build Tool:** Expo EAS (Cloud Build)
- **Version Control:** Git & GitHub

---

## 📂 Project Structure

```text
parkingFinderApp/
│── components/
│   ├── MapViewComponent.js
│   ├── ParkingCard.js
│   └── ZoneFilter.js
│
│── screens/
│   ├── DashboardScreen.js
│   ├── ConfirmBookingScreen.js
│   └── BookingSuccessScreen.js
│
│── navigation/
│   └── AppNavigator.js
│
│── data/
│   └── parkingData.js
│
│── App.js
│── app.json
│── eas.json
│── package.json
│── README.md
