
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  hydrateBookings,
  useAppDispatch,
  useAppSelector,
} from '@monorepo/state';

const BOOKING_STORAGE_KEY = '@superapp/bookings';

export default function BookingPersistence() {
  const dispatch = useAppDispatch();

  const bookings = useAppSelector(
    (state) => state.booking.bookings,
  );

  const [hydrated, setHydrated] = useState(false);

  // Load saved bookings before enabling persistence.
  useEffect(() => {
    let active = true;

    const loadBookings = async () => {
      try {
        const storedBookings = await AsyncStorage.getItem(
          BOOKING_STORAGE_KEY,
        );

        if (!active) {
          return;
        }

        if (storedBookings) {
          const parsedBookings = JSON.parse(storedBookings);

          if (Array.isArray(parsedBookings)) {
            dispatch(hydrateBookings(parsedBookings));
          }
        }
      } catch (error) {
        console.warn('Unable to load saved bookings:', error);
      } finally {
        if (active) {
          setHydrated(true);
        }
      }
    };

    loadBookings();

    return () => {
      active = false;
    };
  }, [dispatch]);

  // Save only after initial hydration.
  useEffect(() => {
    if (!hydrated) {
      return;
    }

    const saveBookings = async () => {
      try {
        await AsyncStorage.setItem(
          BOOKING_STORAGE_KEY,
          JSON.stringify(bookings),
        );
      } catch (error) {
        console.warn('Unable to save bookings:', error);
      }
    };

    saveBookings();
  }, [bookings, hydrated]);

  return null;
}
