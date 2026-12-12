
import React from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import {
  useNavigation,
  useRoute,
  type NavigationProp,
  type RouteProp,
} from '@react-navigation/native';
import {
  cancelBookingFoodOrder,
  useAppDispatch,
  useAppSelector,
} from '@monorepo/state';

import { mockAppData } from '../../../mock';
import type { RootStackParamList } from '../../../navigation/NavigationTypes';
import type { FoodOrderMode } from '../types';

type DetailsRoute = RouteProp<RootStackParamList, 'BookingDetails'>;

export default function BookingDetailsScreen() {
  const route = useRoute<DetailsRoute>();
  const dispatch = useAppDispatch();
  const navigation =
    useNavigation<NavigationProp<RootStackParamList>>();
  const { bookingId } = route.params;

  const booking = useAppSelector((state) =>
    state.booking.bookings.find(
      (item) => item.bookingId === bookingId,
    ),
  );

  if (!booking) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Booking not found</Text>
      </View>
    );
  }

  const restaurant = mockAppData.restaurants.find(
    (item) => item.venueId === booking.venueId,
  );

  const formatLabel = (value: string) =>
    value
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, (letter) => letter.toUpperCase());

  const formatValue = (value: string | number | boolean) => {
    if (typeof value === 'boolean') {
      return value ? 'Yes' : 'No';
    }
    return String(value);
  };

  const orderingModes: FoodOrderMode[] =
    restaurant?.foodOrdering?.enabled
      ? restaurant.foodOrdering.modes
      : restaurant?.supportsFoodOrder
        ? ['PRE_ORDER'] as const
        : [];
  const orderMode =
    orderingModes.includes(booking.foodOrderMode ?? 'PRE_ORDER')
      ? booking.foodOrderMode ?? orderingModes[0]
      : orderingModes[0];

  const confirmCancelPreOrder = () => {
    Alert.alert(
      orderMode === 'TABLE_ORDER'
        ? 'Cancel Table Order'
        : 'Cancel Pre-order',
      'This will remove all food items. Your table reservation will remain confirmed.',
      [
        { text: 'Keep Order', style: 'cancel' },
        {
          text: 'Cancel Order',
          style: 'destructive',
          onPress: () => {
            dispatch(cancelBookingFoodOrder({ bookingId }));
            Alert.alert(
              'Order cancelled',
              'The food order was removed while your table reservation remains active.',
            );
          },
        },
      ],
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <View style={styles.headerCard}>
        <Text style={styles.successTitle}>Booking Details</Text>
        <Text style={styles.referenceLabel}>Booking Reference</Text>
        <Text style={styles.reference}>{booking.bookingId}</Text>
        <Text style={styles.status}>{booking.status}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Restaurant Information</Text>

        <Text style={styles.restaurantName}>
          {booking.restaurantName}
        </Text>

        <Text style={styles.detail}>
          Locality: {restaurant?.locality ?? 'Not available'}
        </Text>

        <Text style={styles.detail}>
          Category: {restaurant?.category ?? 'Not available'}
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Reservation Information</Text>

        <Text style={styles.detail}>Seating: {booking.seating}</Text>
        <Text style={styles.detail}>Time: {booking.timeSlot}</Text>
        <Text style={styles.detail}>Status: {booking.status}</Text>
        <Text style={styles.detail}>
          Created: {new Date(booking.createdAt).toLocaleString()}
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Booking Information</Text>

        {Object.entries(booking.bookingValues).map(([key, value]) => (
          <View key={key} style={styles.valueRow}>
            <Text style={styles.valueLabel}>{formatLabel(key)}</Text>
            <Text style={styles.valueText}>{formatValue(value)}</Text>
          </View>
        ))}

        {Object.keys(booking.bookingValues).length === 0 && (
          <Text style={styles.emptyText}>
            No additional booking information.
          </Text>
        )}
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Ordered Food Items</Text>

        {booking.orderedItems?.length ? (
          booking.orderedItems.map((item, index) => (
            <View
              key={`${item.itemId}-${item.customization ?? ''}-${index}`}
              style={styles.foodRow}
            >
              <View style={styles.foodInfo}>
                <Text style={styles.foodName}>{item.name}</Text>
                <Text style={styles.detail}>
                  Quantity: {item.quantity}
                </Text>
                {item.customization ? (
                  <Text style={styles.detail}>
                    Customization: {item.customization}
                  </Text>
                ) : null}
              </View>

              <Text style={styles.foodPrice}>
                ₹{(item.price * item.quantity).toFixed(2)}
              </Text>
            </View>
          ))
        ) : (
          <Text style={styles.emptyText}>
            No food items were added to this booking.
          </Text>
        )}

        {booking.orderedItems?.length ? (
          <View style={styles.totalSection}>
            <View style={styles.totalRow}>
              <Text style={styles.detail}>Subtotal</Text>
              <Text style={styles.detail}>
                ₹{(booking.subtotal ?? 0).toFixed(2)}
              </Text>
            </View>

            <View style={styles.totalRow}>
              <Text style={styles.detail}>Tax</Text>
              <Text style={styles.detail}>
                ₹{(booking.tax ?? 0).toFixed(2)}
              </Text>
            </View>

            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total Amount</Text>
              <Text style={styles.totalAmount}>
                ₹{(booking.totalAmount ?? 0).toFixed(2)}
              </Text>
            </View>
          </View>
        ) : null}

        {booking.orderedItems?.length ? (
          <View style={styles.orderActions}>
            {orderMode ? (
              <TouchableOpacity
                style={styles.orderButton}
                onPress={() =>
                  navigation.navigate('FoodMenu', {
                    venueId: booking.venueId,
                    bookingId: booking.bookingId,
                    orderMode,
                  })
                }
                accessibilityRole="button"
              >
                <Text style={styles.orderButtonText}>
                  {orderMode === 'TABLE_ORDER'
                    ? 'Edit Table Order'
                    : 'Edit Pre-order'}
                </Text>
              </TouchableOpacity>
            ) : null}

            <TouchableOpacity
              style={styles.cancelOrderButton}
              onPress={confirmCancelPreOrder}
              accessibilityRole="button"
            >
              <Text style={styles.cancelOrderButtonText}>
                {orderMode === 'TABLE_ORDER'
                  ? 'Cancel Table Order'
                  : 'Cancel Pre-order'}
              </Text>
            </TouchableOpacity>
          </View>
        ) : null}
      </View>

      <TouchableOpacity
        style={styles.homeButton}
        onPress={() =>
          navigation.navigate('MainTabs', {
            screen: 'Home',
          })
        }
        activeOpacity={0.85}
        accessibilityRole="button"
      >
        <Text style={styles.homeButtonText}>Back to Home</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
   container: {
    flex: 1,
    backgroundColor: '#F7F8FA',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#202124',
    textAlign: 'center',
    marginTop: 40,
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  headerCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 14,
    alignItems: 'center',
    marginBottom: 16,
  },
  successTitle: {
    fontSize: 21,
    fontWeight: '700',
    color: '#202124',
  },
  referenceLabel: {
    marginTop: 18,
    color: '#777777',
    fontSize: 13,
  },
  reference: {
    fontSize: 23,
    fontWeight: '700',
    color: '#1D4ED8',
    marginTop: 5,
  },
  status: {
    color: '#16A34A',
    fontWeight: '700',
    marginTop: 12,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 14,
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#202124',
    marginBottom: 14,
  },
  restaurantName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333333',
    marginBottom: 8,
  },
  detail: {
    color: '#555555',
    fontSize: 14,
    marginTop: 8,
  },
  valueRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 9,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
    gap: 12,
  },
  valueLabel: {
    color: '#666666',
    fontSize: 14,
    flex: 1,
  },
  valueText: {
    color: '#202124',
    fontSize: 14,
    fontWeight: '600',
    flex: 1,
    textAlign: 'right',
  },
  emptyText: {
    color: '#777777',
    fontSize: 14,
  },
  foodRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
    gap: 12,
  },
  foodInfo: {
    flex: 1,
  },
  foodName: {
    color: '#202124',
    fontSize: 15,
    fontWeight: '600',
  },
  foodPrice: {
    color: '#202124',
    fontWeight: '700',
  },
  totalSection: {
    marginTop: 12,
  },
  orderButton: {
    backgroundColor: '#1D4ED8',
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 16,
    paddingVertical: 13,
  },
  orderButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  orderActions: {
    marginTop: 4,
  },
  cancelOrderButton: {
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
    paddingVertical: 13,
    borderWidth: 1,
    borderColor: '#FCA5A5',
    backgroundColor: '#FEF2F2',
  },
  cancelOrderButtonText: {
    color: '#DC2626',
    fontSize: 14,
    fontWeight: '700',
  },
  homeButton: {
    backgroundColor: '#1D4ED8',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 15,
    marginBottom: 8,
  },
  homeButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  totalLabel: {
    color: '#202124',
    fontWeight: '700',
    fontSize: 15,
  },
  totalAmount: {
    color: '#1D4ED8',
    fontWeight: '700',
    fontSize: 16,
  },
});
