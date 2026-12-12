
import React, { useCallback, useMemo } from 'react';

import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  StatusBar,
} from 'react-native';

import { useNavigation } from '@react-navigation/native';

import type {
  BottomTabNavigationProp,
} from '@react-navigation/bottom-tabs';

import { useGetShellConfigQuery } from '../services/shellApi';

import DynamicWidgetRenderer from '../shell/components/DynamicWidgetRenderer';
import { useShellBridge } from '../shell/ShellBridge';
import { useAppSelector } from '@monorepo/state';

import type {
  MainTabParamList,
} from '../navigation/NavigationTypes';

type HomeNavigationProp = BottomTabNavigationProp<
  MainTabParamList,
  'Home'
>;

export default function HomeScreen() {
  const navigation = useNavigation<HomeNavigationProp>();
  const { activeEvent, clearActiveEvent } = useShellBridge();
  const bookings = useAppSelector((state) => state.booking.bookings);
  const preOrderBooking = useMemo(
    () =>
      bookings.find(
        (booking) =>
          booking.foodOrderMode &&
          booking.orderedItems &&
          booking.orderedItems.length > 0,
      ),
    [bookings],
  );
  const preOrderItemCount = useMemo(
    () =>
      preOrderBooking?.orderedItems?.reduce(
        (count, item) => count + item.quantity,
        0,
      ) ?? 0,
    [preOrderBooking],
  );

  const {
    data: shellConfig,
    isLoading,
    isError,
    refetch,
  } = useGetShellConfigQuery();

  // Navigation handlers
  const handleExploreRestaurants = useCallback(() => {
    navigation.navigate('Explore');
  }, [navigation]);

  const handleMyBookings = useCallback(() => {
    navigation.navigate('Bookings');
  }, [navigation]);

  const handleBannerPress = useCallback((deepLink: string) => {
    const venueId = deepLink.split('/').pop();

    if (venueId) {
      navigation.getParent()?.navigate('RestaurantDetails', { venueId });
    }
  }, [navigation]);

  const handleAppPress = useCallback((appId: string) => {
    if (appId === 'universal_dining') {
      navigation.navigate('Explore');
    }
  }, [navigation]);

  // Loading state
  if (isLoading) {
    return (
      <View style={styles.center}>
        <StatusBar barStyle="dark-content" />

        <ActivityIndicator
          size="large"
          color="#2563EB"
        />

        <Text style={styles.loadingText}>
          Preparing your experience...
        </Text>
      </View>
    );
  }

  // Error state
  if (isError || !shellConfig) {
    return (
      <View style={styles.center}>
        <StatusBar barStyle="dark-content" />

        <View style={styles.errorIcon}>
          <Text style={styles.errorEmoji}>!</Text>
        </View>

        <Text style={styles.errorTitle}>
          Something went wrong
        </Text>

        <Text style={styles.errorText}>
          We couldn't load your dining experience.
          Please try again.
        </Text>

        <TouchableOpacity
          style={styles.retryButton}
          onPress={() => refetch()}
          activeOpacity={0.8}
        >
          <Text style={styles.retryText}>
            Try Again
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >

        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <Text style={styles.headerEyebrow}>
              RESTAURANT DISCOVERY
            </Text>

            <Text style={styles.headerTitle}>
              Discover
            </Text>

            <Text style={styles.headerSubtitle}>
              Find your next dining experience
            </Text>
          </View>

          <View style={styles.headerIcon}>
            <Text style={styles.headerEmoji}>🍽️</Text>
          </View>
        </View>

        {/* Hero Section */}
        <View style={styles.heroCard}>
          <View style={styles.heroBadge}>
            <Text style={styles.heroBadgeText}>
              YOUR NEXT FOOD EXPERIENCE
            </Text>
          </View>

          <Text style={styles.heroTitle}>
            Good food.{'\n'}Great moments.
          </Text>

          <Text style={styles.heroDescription}>
            Explore restaurants and reserve
            your perfect table.
          </Text>

          <TouchableOpacity
            style={styles.exploreButton}
            activeOpacity={0.85}
            onPress={handleExploreRestaurants}
            accessibilityRole="button"
          >
            <Text style={styles.exploreButtonText}>
              Explore Restaurants
            </Text>

            <Text style={styles.exploreArrow}>
              →
            </Text>
          </TouchableOpacity>

          <Text style={styles.heroDecoration}>
            ✦
          </Text>
        </View>

        {/* My Bookings Section */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>
              Your Reservations
            </Text>

            <Text style={styles.sectionSubtitle}>
              Keep your dining plans organized
            </Text>
          </View>

          <TouchableOpacity
            onPress={handleMyBookings}
            activeOpacity={0.7}
          >
            <Text style={styles.seeAll}>
              Manage All
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.bookingCard}
          activeOpacity={0.8}
          onPress={handleMyBookings}
          accessibilityRole="button"
        >
          <View style={styles.bookingIcon}>
            <Text style={styles.bookingEmoji}>
              📅
            </Text>
          </View>

          <View style={styles.bookingContent}>
            <Text style={styles.bookingTitle}>
              My Bookings
            </Text>

            <Text style={styles.bookingDescription}>
              View, manage and cancel your reservations
            </Text>
          </View>

          <Text style={styles.bookingArrow}>
            ›
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.preOrderCard,
            preOrderBooking
              ? styles.preOrderCardActive
              : styles.preOrderCardEmpty,
          ]}
          activeOpacity={0.8}
          onPress={() => {
            if (!preOrderBooking) {
              handleExploreRestaurants();
              return;
            }

            navigation.getParent()?.navigate('BookingDetails', {
              bookingId: preOrderBooking.bookingId,
            });
          }}
          accessibilityRole="button"
        >
          <View style={styles.preOrderIcon}>
            <Text style={styles.preOrderEmoji}>🛒</Text>
          </View>

          <View style={styles.bookingContent}>
            <Text
              style={[
                styles.preOrderTitle,
                preOrderBooking
                  ? styles.preOrderTitleActive
                  : styles.preOrderTitleEmpty,
              ]}
            >
              {preOrderBooking
                ? 'Pre-order Cart'
                : 'Check Pre-order'}
            </Text>

            <Text
              style={[
                styles.preOrderDescription,
                preOrderBooking
                  ? styles.preOrderDescriptionActive
                  : styles.preOrderDescriptionEmpty,
              ]}
            >
              {preOrderBooking
                ? `${preOrderItemCount} item${preOrderItemCount === 1 ? '' : 's'} • ₹${(preOrderBooking.totalAmount ?? 0).toFixed(2)}`
                : 'Browse restaurants to add food to a booking'}
            </Text>
          </View>

          <Text
            style={[
              styles.bookingArrow,
              preOrderBooking
                ? styles.preOrderArrowActive
                : styles.preOrderArrowEmpty,
            ]}
          >
            ›
          </Text>
        </TouchableOpacity>

        {/* Quick Actions */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>
              Explore Dining
            </Text>

            <Text style={styles.sectionSubtitle}>
              Everything for your next meal
            </Text>
          </View>
        </View>

        <View style={styles.quickActions}>
          <TouchableOpacity
            style={styles.quickCard}
            activeOpacity={0.8}
            onPress={handleExploreRestaurants}
          >
            <View style={styles.quickIconBlue}>
              <Text style={styles.quickEmoji}>🍴</Text>
            </View>

            <Text style={styles.quickTitle}>
              Restaurants
            </Text>

            <Text style={styles.quickDescription}>
              Discover dining places
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.quickCard}
            activeOpacity={0.8}
            onPress={handleMyBookings}
          >
            <View style={styles.quickIconOrange}>
              <Text style={styles.quickEmoji}>🗓️</Text>
            </View>

            <Text style={styles.quickTitle}>
              Reservations
            </Text>

            <Text style={styles.quickDescription}>
              Manage your tables
            </Text>
          </TouchableOpacity>
        </View>

        {/* Server Driven Widgets */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>
              Recommended for You
            </Text>

            <Text style={styles.sectionSubtitle}>
              Explore our latest dining experiences
            </Text>
          </View>
        </View>

        <View style={styles.widgetSection}>
          {shellConfig.widgets?.map((widget) => (
            <View
              key={widget.id}
              style={styles.widget}
            >
              <DynamicWidgetRenderer
                widget={widget}
                onBannerPress={handleBannerPress}
                onAppPress={handleAppPress}
              />
            </View>
          ))}
        </View>

        {activeEvent ? (
          <TouchableOpacity
            style={styles.activeEventBanner}
            onPress={() => {
              if (activeEvent.type === 'BOOKING_COMPLETED') {
                navigation.getParent()?.navigate('BookingDetails', {
                  bookingId: activeEvent.payload.bookingId,
                });
              } else {
                navigation.getParent()?.navigate('BookingDetails', {
                  bookingId: activeEvent.payload.bookingId,
                });
              }
              clearActiveEvent();
            }}
            accessibilityRole="button"
          >
            <Text style={styles.activeEventTitle}>
              {activeEvent.type === 'BOOKING_COMPLETED'
                ? `Booking confirmed: ${activeEvent.payload.restaurantName}`
                : `${activeEvent.payload.orderMode.replace('_', ' ')} saved`}
            </Text>
            {activeEvent.type === 'ORDER_SAVED' ? (
              <Text style={styles.activeEventSubtitle}>
                Total ₹{activeEvent.payload.totalAmount.toFixed(2)}
              </Text>
            ) : null}
          </TouchableOpacity>
        ) : null}

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Made for memorable dining experiences
          </Text>

          <Text style={styles.footerEmoji}>
            ❤️
          </Text>
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FB',
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 40,
  },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },

  headerContent: {
    flex: 1,
  },

  headerEyebrow: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.5,
    color: '#64748B',
    marginBottom: 6,
  },

  headerTitle: {
    fontSize: 30,
    fontWeight: '800',
    color: '#172554',
  },

  headerSubtitle: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 5,
  },

  headerIcon: {
    width: 48,
    height: 48,
    backgroundColor: '#DBEAFE',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerEmoji: {
    fontSize: 24,
  },

  // Hero
  heroCard: {
    backgroundColor: '#172554',
    borderRadius: 22,
    padding: 22,
    marginBottom: 30,
    overflow: 'hidden',
    minHeight: 235,
  },

  heroBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#334A79',
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 20,
  },

  heroBadgeText: {
    color: '#BFDBFE',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
  },

  heroTitle: {
    color: '#FFFFFF',
    fontSize: 29,
    fontWeight: '800',
    lineHeight: 36,
    marginTop: 20,
  },

  heroDescription: {
    color: '#CBD5E1',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 9,
    maxWidth: '85%',
  },

  exploreButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 11,
    paddingHorizontal: 16,
    paddingVertical: 13,
    marginTop: 20,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
  },

  exploreButtonText: {
    color: '#1D4ED8',
    fontSize: 13,
    fontWeight: '700',
  },

  exploreArrow: {
    color: '#1D4ED8',
    fontSize: 19,
    marginLeft: 12,
  },

  heroDecoration: {
    position: 'absolute',
    right: 20,
    bottom: 12,
    fontSize: 75,
    color: '#334A79',
    opacity: 0.6,
  },

  // Section Headers
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
    marginTop: 4,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: '#172554',
  },

  sectionSubtitle: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 5,
  },

  seeAll: {
    fontSize: 12,
    color: '#2563EB',
    fontWeight: '700',
  },

  // Booking Card
  bookingCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
    borderWidth: 1,
    borderColor: '#E8EDF5',
    elevation: 2,
    shadowColor: '#000000',
    shadowOpacity: 0.04,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  bookingIcon: {
    width: 50,
    height: 50,
    backgroundColor: '#EFF6FF',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },

  bookingEmoji: {
    fontSize: 23,
  },

  bookingContent: {
    flex: 1,
  },

  bookingTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#172554',
  },

  bookingDescription: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 5,
    lineHeight: 17,
  },

  bookingArrow: {
    fontSize: 28,
    color: '#94A3B8',
    marginLeft: 8,
  },
  preOrderCard: {
    borderRadius: 17,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
    marginTop: -18,
    borderWidth: 1,
  },
  preOrderCardActive: {
    backgroundColor: '#F0FDF4',
    borderColor: '#BBF7D0',
  },
  preOrderCardEmpty: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E8EDF5',
  },
  preOrderIcon: {
    width: 50,
    height: 50,
    backgroundColor: '#DCFCE7',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  preOrderEmoji: {
    fontSize: 23,
  },
  preOrderTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  preOrderTitleActive: {
    color: '#166534',
  },
  preOrderTitleEmpty: {
    color: '#172554',
  },
  preOrderDescription: {
    fontSize: 11,
    marginTop: 5,
    lineHeight: 17,
  },
  preOrderDescriptionActive: {
    color: '#15803D',
  },
  preOrderDescriptionEmpty: {
    color: '#64748B',
  },
  preOrderArrowActive: {
    color: '#16A34A',
  },
  preOrderArrowEmpty: {
    color: '#94A3B8',
  },

  // Quick Actions
  quickActions: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 30,
  },

  quickCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    padding: 15,
    borderWidth: 1,
    borderColor: '#E8EDF5',
  },

  quickIconBlue: {
    width: 43,
    height: 43,
    backgroundColor: '#EFF6FF',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 13,
  },

  quickIconOrange: {
    width: 43,
    height: 43,
    backgroundColor: '#FFF7ED',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 13,
  },

  quickEmoji: {
    fontSize: 21,
  },

  quickTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#172554',
  },

  quickDescription: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 5,
    lineHeight: 16,
  },

  // Dynamic Widgets
  widgetSection: {
    marginTop: 2,
  },

  widget: {
    marginBottom: 20,
  },
  activeEventBanner: {
    backgroundColor: '#DCFCE7',
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
  },
  activeEventTitle: {
    color: '#166534',
    fontSize: 14,
    fontWeight: '700',
  },
  activeEventSubtitle: {
    color: '#166534',
    marginTop: 4,
  },

  // Footer
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    marginTop: 10,
  },

  footerText: {
    fontSize: 11,
    color: '#94A3B8',
  },

  footerEmoji: {
    fontSize: 12,
    marginLeft: 5,
  },

  // Loading
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#F5F7FB',
  },

  loadingText: {
    marginTop: 14,
    color: '#64748B',
    fontSize: 14,
  },

  // Error
  errorIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FEE2E2',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },

  errorEmoji: {
    fontSize: 30,
    color: '#DC2626',
    fontWeight: '700',
  },

  errorTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#172554',
  },

  errorText: {
    fontSize: 13,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
  },

  retryButton: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 30,
    paddingVertical: 13,
    borderRadius: 12,
    marginTop: 20,
  },

  retryText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
});
