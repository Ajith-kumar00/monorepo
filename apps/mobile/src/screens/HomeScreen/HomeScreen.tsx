
import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
} from 'react';

import {
  ActivityIndicator,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  StatusBar,
} from 'react-native';

import { useNavigation } from '@react-navigation/native';

import type {
  BottomTabNavigationProp,
} from '@react-navigation/bottom-tabs';

import { useGetShellConfigQuery } from '../../services/shellApi';

import ActionButton from '../../components/ActionButton/ActionButton';
import FullScreenLayoutContext from '../../layout/FullScreenLayoutContext';
import DynamicWidgetRenderer from '../../shell/components/DynamicWidgetRenderer';
import { useShellBridge } from '../../hooks/useShellBridge';
import { useAppSelector } from '@monorepo/state';
import WelcomeScreen from '../../components/WelcomeScreen/WelcomeScreen';
import styles from './HomeScreen.styles';

import type {
  MainTabParamList,
} from '../../navigation/NavigationTypes';

type HomeNavigationProp = BottomTabNavigationProp<
  MainTabParamList,
  'Home'
>;

export default function HomeScreen() {
  const navigation = useNavigation<HomeNavigationProp>();
  const layout = useContext(FullScreenLayoutContext);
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

  if (!layout) {
    throw new Error('HomeScreen must be rendered inside AppContent.');
  }

  useEffect(() => {
    navigation.setOptions({
      tabBarStyle: layout.fullScreen ? { display: 'none' } : undefined,
    });
  }, [layout.fullScreen, navigation]);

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

  if (layout.fullScreen) {
    return (
      <WelcomeScreen
        onGetStarted={() => {
          layout.setFullScreen(false);
        }}
      />
    );
  }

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

        <ActionButton
          label="Try Again"
          onPress={() => refetch()}
          buttonStyle={styles.retryButton}
          labelStyle={styles.retryText}
          activeOpacity={0.8}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>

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

       

      </ScrollView>
    </View>
  );
}
