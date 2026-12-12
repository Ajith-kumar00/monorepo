
import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  useNavigation,
  useRoute,
  type RouteProp,
} from '@react-navigation/native';

import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { useAppSelector } from '@monorepo/state';
import type { RootStackParamList } from '../../../navigation/NavigationTypes';
import { mockAppData } from '../../../mock';
import type { FoodOrderMode } from '../types';

type ConfirmationRoute = RouteProp<
  RootStackParamList,
  'BookingConfirmation'
>;

type NavigationProp =
  NativeStackNavigationProp<RootStackParamList>;

export default function BookingConfirmationScreen() {
  const route = useRoute<ConfirmationRoute>();
  const navigation = useNavigation<NavigationProp>();

  const booking = useAppSelector((state) =>
    state.booking.bookings.find(
      (item) => item.bookingId === route.params.bookingId,
    ),
  );

  const restaurant = booking
    ? mockAppData.restaurants.find(
        (item) => item.venueId === booking.venueId,
      )
    : undefined;
  const supportsPreOrder =
    restaurant?.supportsFoodOrder === true ||
    restaurant?.foodOrdering?.enabled === true;
  const configuredModes: FoodOrderMode[] =
    restaurant?.foodOrdering?.enabled
      ? restaurant.foodOrdering.modes
      : [];
  const orderingModes: FoodOrderMode[] = supportsPreOrder
    ? Array.from(
        new Set<FoodOrderMode>([
          ...configuredModes,
          'PRE_ORDER',
        ]),
      )
    : [];

  if (!booking) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyTitle}>Booking not found</Text>
        <Text style={styles.emptySubtitle}>
          We couldn't find your reservation details.
        </Text>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => navigation.navigate('Home')}
          accessibilityRole="button"
        >
          <Text style={styles.primaryButtonText}>Go Home</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const formatLabel = (value: string) =>
    value
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, (char) => char.toUpperCase());

  return (
 
<SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
  <StatusBar barStyle="dark-content" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Success Header */}
        <View style={styles.header}>
          <View style={styles.successCircle}>
            <Text style={styles.checkIcon}>✓</Text>
          </View>

          <Text style={styles.title}>
            Booking Confirmed!
          </Text>

          <Text style={styles.subtitle}>
            Your table is reserved successfully.
            We look forward to seeing you!
          </Text>
        </View>

        {/* Booking Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>
              Booking Details
            </Text>

            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>
                {booking.status}
              </Text>
            </View>
          </View>

          {/* Reference */}
          <View style={styles.referenceBox}>
            <Text style={styles.referenceLabel}>
              BOOKING REFERENCE
            </Text>

            <Text style={styles.reference}>
              {booking.bookingId}
            </Text>
          </View>

          {/* Restaurant */}
          <View style={styles.detailRow}>
            <View style={styles.detailIcon}>
              <Text>🍽️</Text>
            </View>

            <View style={styles.detailContent}>
              <Text style={styles.label}>Restaurant</Text>
              <Text style={styles.value}>
                {booking.restaurantName}
              </Text>
            </View>
          </View>

          <View style={styles.divider} />

          {/* Seating and Time */}
          <View style={styles.infoGrid}>
            <View style={styles.infoItem}>
              <Text style={styles.emoji}>🪑</Text>
              <Text style={styles.label}>Seating</Text>
              <Text style={styles.value}>
                {booking.seating}
              </Text>
            </View>

            <View style={styles.infoItem}>
              <Text style={styles.emoji}>🕒</Text>
              <Text style={styles.label}>Time Slot</Text>
              <Text style={styles.value}>
                {booking.timeSlot}
              </Text>
            </View>
          </View>

          {/* Dynamic Booking Values */}
         {Object.entries(booking.bookingValues)
  .filter(([, value]) => value !== null && value !== undefined && value !== '')
  .map(([key, value]) => (
    <View key={key} style={styles.dynamicRow}>
      <Text style={styles.label}>{formatLabel(key)}</Text>
      <Text style={styles.value}>{String(value)}</Text>
    </View>
  ))}
        </View>

        {/* Information */}
        <View style={styles.notice}>
          <Text style={styles.noticeIcon}>ℹ️</Text>
          <Text style={styles.noticeText}>
            Please arrive on time and keep your
            booking reference handy.
          </Text>
        </View>

        {/* Actions */}
       {orderingModes.length > 0 && (
          <>
            {orderingModes.map((orderMode) => (
              <TouchableOpacity
                key={orderMode}
                style={styles.primaryButton}
                onPress={() =>
                  navigation.navigate('FoodMenu', {
                    venueId: booking.venueId,
                    bookingId: booking.bookingId,
                    orderMode,
                  })
                }
                accessibilityRole="button"
              >
                <Text style={styles.primaryButtonText}>
                  {booking.orderedItems?.length
                    ? orderMode === 'TABLE_ORDER'
                      ? 'Edit Table Order'
                      : 'Edit Pre-order'
                    : orderMode === 'TABLE_ORDER'
                      ? 'Start Table Order'
                      : 'Pre-order Food'}
                </Text>
              </TouchableOpacity>
            ))}
          </>
       )}

       <TouchableOpacity
  style={styles.primaryButton}
  onPress={() =>
    navigation.navigate('MainTabs', {
      screen: 'Bookings',
    })
  }
  accessibilityRole="button"
>
  <Text style={styles.primaryButtonText}>
    View My Bookings
  </Text>
</TouchableOpacity>

   <TouchableOpacity
  style={styles.secondaryButton}
  onPress={() =>
    navigation.navigate('MainTabs', {
      screen: 'Home',
    })
  }
  accessibilityRole="button"
>
  <Text style={styles.secondaryButtonText}>
    Back to Home
  </Text>
</TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },

  scrollContent: {
    flexGrow: 1,
    padding: 20,
    paddingBottom: 32,
  },

  header: {
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 28,
  },

  successCircle: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: '#DCFCE7',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    borderWidth: 6,
    borderColor: '#F0FDF4',
  },

  checkIcon: {
    fontSize: 42,
    fontWeight: '800',
    color: '#16A34A',
  },

  title: {
    fontSize: 27,
    fontWeight: '800',
    color: '#166534',
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 22,
    marginTop: 10,
    paddingHorizontal: 12,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    elevation: 3,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
  },

  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E293B',
  },

  statusBadge: {
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },

  statusText: {
    color: '#15803D',
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'capitalize',
  },

  referenceBox: {
    backgroundColor: '#EFF6FF',
    padding: 18,
    borderRadius: 14,
    alignItems: 'center',
    marginBottom: 22,
  },

  referenceLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
    color: '#64748B',
  },

  reference: {
    fontSize: 23,
    fontWeight: '800',
    color: '#1D4ED8',
    marginTop: 8,
  },

  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },

  detailIcon: {
    width: 42,
    height: 42,
    backgroundColor: '#F1F5F9',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },

  detailContent: {
    flex: 1,
  },

  divider: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginBottom: 20,
  },

  infoGrid: {
    flexDirection: 'row',
    marginBottom: 16,
  },

  infoItem: {
    flex: 1,
  },

  emoji: {
    fontSize: 22,
    marginBottom: 8,
  },

  label: {
    fontSize: 12,
    color: '#94A3B8',
    marginBottom: 5,
  },

  value: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1E293B',
  },

  dynamicRow: {
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    paddingTop: 14,
    marginTop: 14,
  },

  notice: {
    flexDirection: 'row',
    backgroundColor: '#EFF6FF',
    padding: 14,
    borderRadius: 12,
    marginTop: 20,
    marginBottom: 8,
    alignItems: 'center',
  },

  noticeIcon: {
    fontSize: 18,
    marginRight: 10,
  },

  noticeText: {
    flex: 1,
    fontSize: 13,
    color: '#1E40AF',
    lineHeight: 20,
  },

  primaryButton: {
    backgroundColor: '#2563EB',
    padding: 17,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 20,
    elevation: 2,
  },

  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },

  secondaryButton: {
    padding: 16,
    alignItems: 'center',
    marginTop: 6,
  },

  secondaryButtonText: {
    color: '#2563EB',
    fontSize: 15,
    fontWeight: '700',
  },

  emptyContainer: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },

  emptyTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1E293B',
  },

  emptySubtitle: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 8,
  },
});
