
import type { NavigatorScreenParams } from '@react-navigation/native';

export type RootStackParamList = {
  Home: undefined;
  DiningDirectory: undefined;

  RestaurantDetails: {
    venueId: string;
  };

  BookingConfirmation: {
    bookingId: string;
  };

  MyBookings: undefined;

  BookingDetails: {
    bookingId: string;
  };
  FoodMenu: {
    venueId: string;
    bookingId: string;
    orderMode?: 'PRE_ORDER' | 'TABLE_ORDER';
  };
  MainTabs: NavigatorScreenParams<MainTabParamList>;
};
export type MainTabParamList = {
  Home: undefined;
  Explore: undefined;
  Bookings: undefined;
  Profile: undefined;
};