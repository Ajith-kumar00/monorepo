
import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import {
  useNavigation,
  type NavigationProp,
} from '@react-navigation/native';

import { useAppSelector } from '@monorepo/state';
import type { RootStackParamList } from '../../../navigation/NavigationTypes';

export default function MyBookingsScreen() {
  const navigation =
    useNavigation<NavigationProp<RootStackParamList>>();

  const bookings = useAppSelector(
    (state) => state.booking.bookings,
  );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <Text style={styles.title}>My Bookings</Text>

      {bookings.length === 0 ? (
        <Text style={styles.empty}>
          You don't have any bookings yet.
        </Text>
      ) : (
        bookings.map((booking) => (
          <View key={booking.bookingId} style={styles.card}>
            <Text style={styles.restaurant}>
              {booking.restaurantName}
            </Text>

            <Text style={styles.reference}>
              Reference: {booking.bookingId}
            </Text>

            <Text style={styles.detail}>
              Seating: {booking.seating}
            </Text>

            <Text style={styles.detail}>
              Time: {booking.timeSlot}
            </Text>

            <Text style={styles.status}>
              {booking.status}
            </Text>

            <TouchableOpacity
              style={styles.detailsButton}
              onPress={() =>
                navigation.navigate('BookingDetails', {
                  bookingId: booking.bookingId,
                })
              }
            >
              <Text style={styles.detailsButtonText}>
                View Details →
              </Text>
            </TouchableOpacity>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F8FA',
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 20,
    color: '#202124',
  },
  empty: {
    color: '#777777',
    textAlign: 'center',
    marginTop: 40,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 12,
    marginBottom: 14,
  },
  restaurant: {
    fontSize: 17,
    fontWeight: '700',
    color: '#202124',
  },
  reference: {
    color: '#1D4ED8',
    fontWeight: '600',
    marginTop: 8,
  },
  detail: {
    marginTop: 8,
    color: '#555555',
  },
  status: {
    color: '#16A34A',
    fontWeight: '700',
    marginTop: 12,
  },
  detailsButton: {
    backgroundColor: '#1D4ED8',
    padding: 13,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 16,
  },
  detailsButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
});
