
import React from 'react';
import {
  NavigationContainer,
} from '@react-navigation/native';
import {
  createNativeStackNavigator,
} from '@react-navigation/native-stack';
import {
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';
import { Text, View } from 'react-native';

import type {
  RootStackParamList,
  MainTabParamList,
} from './NavigationTypes';

import HomeScreen from '../screens/HomeScreen/HomeScreen';

import ProfileScreen from '../screens/ProfileScreen';
import { microAppRegistry } from '../shell/MicroAppRegistry';
import BottomTabIcon from './BottomTabIcon';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

const COLORS = {
  primary: '#2563EB',
  inactive: '#94A3B8',
  background: '#FFFFFF',
  screen: '#F8FAFC',
};

function MissingMicroApp() {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>Micro-app unavailable</Text>
    </View>
  );
}

function MainTabNavigator() {
  const exploreApp = microAppRegistry.find(
    (app) => app.tab?.name === 'Explore',
  );
  const bookingsApp = microAppRegistry.find(
    (app) => app.tab?.name === 'Bookings',
  );

  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.inactive,

        tabBarStyle: {
          height: 65,
          paddingTop: 8,
          paddingBottom: 8,
          backgroundColor: COLORS.background,
          borderTopWidth: 1,
          borderTopColor: '#E2E8F0',
          elevation: 10,
        },

        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
          marginTop: 2,
        },

        tabBarIcon: ({ color, focused }) => (
          <BottomTabIcon
            name={route.name as 'Home' | 'Explore' | 'Bookings' | 'Profile'}
            color={color}
            focused={focused}
          />
        ),
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ tabBarLabel: 'Home' }}
      />

      <Tab.Screen
        name="Explore"
        component={
          exploreApp?.tab?.component ?? MissingMicroApp
        }
        options={{ tabBarLabel: 'Explore' }}
      />

      <Tab.Screen
        name="Bookings"
        component={
          bookingsApp?.tab?.component ?? MissingMicroApp
        }
        options={{ tabBarLabel: 'Bookings' }}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ tabBarLabel: 'Profile' }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="MainTabs"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#FFFFFF',
          },
          headerTintColor: '#0F172A',
          headerTitleStyle: {
            fontSize: 18,
            fontWeight: '700',
          },
          headerShadowVisible: false,
          contentStyle: {
            backgroundColor: COLORS.screen,
          },
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen
          name="MainTabs"
          component={MainTabNavigator}
          options={{ headerShown: false }}
        />

        {microAppRegistry.flatMap((app) =>
          app.routes.map((route) => (
            <Stack.Screen
              key={`${app.appId}-${route.name}`}
              name={route.name as keyof RootStackParamList}
              component={route.component}
              options={
                route.name === 'BookingConfirmation'
                  ? {
                      title: route.title,
                      headerBackVisible: false,
                      gestureEnabled: false,
                    }
                  : { title: route.title }
              }
            />
          )),
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
