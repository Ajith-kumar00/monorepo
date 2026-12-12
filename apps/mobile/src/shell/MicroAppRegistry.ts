import type { ComponentType } from 'react';

import DiningDirectoryScreen from '../micro-apps/universal-dining/screens/DiningDirectoryScreen';
import RestaurantDetailsScreen from '../micro-apps/universal-dining/screens/RestaurantDetailsScreen';
import BookingConfirmationScreen from '../micro-apps/universal-dining/screens/BookingConfirmationScreen';
import MyBookingsScreen from '../micro-apps/universal-dining/screens/MyBookingsScreen';
import BookingDetailsScreen from '../micro-apps/universal-dining/screens/BookingDetailsScreen';
import FoodMenuScreen from '../micro-apps/universal-dining/screens/FoodMenuScreen';

export interface MicroAppRoute {
  name: string;
  component: ComponentType<any>;
  title: string;
}

export interface MicroAppRegistration {
  appId: string;
  name: string;
  enabled: boolean;
  tab?: {
    name: 'Explore' | 'Bookings';
    component: ComponentType<any>;
  };
  routes: MicroAppRoute[];
}

export const microAppRegistry: MicroAppRegistration[] = [
  {
    appId: 'universal_dining',
    name: 'Dine & Order',
    enabled: true,
    tab: {
      name: 'Explore',
      component: DiningDirectoryScreen,
    },
    routes: [
      {
        name: 'RestaurantDetails',
        component: RestaurantDetailsScreen,
        title: 'Restaurant Details',
      },
      {
        name: 'BookingConfirmation',
        component: BookingConfirmationScreen,
        title: 'Booking Confirmed',
      },
      {
        name: 'BookingDetails',
        component: BookingDetailsScreen,
        title: 'Booking Details',
      },
      {
        name: 'FoodMenu',
        component: FoodMenuScreen,
        title: 'Food Menu',
      },
    ],
  },
  {
    appId: 'universal_dining_bookings',
    name: 'My Bookings',
    enabled: true,
    tab: {
      name: 'Bookings',
      component: MyBookingsScreen,
    },
    routes: [],
  },
];
