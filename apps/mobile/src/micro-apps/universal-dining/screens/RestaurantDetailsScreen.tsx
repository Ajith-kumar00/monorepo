
import React, { useRef } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';

import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import {
  useRoute,
  useNavigation,
  type RouteProp,
} from '@react-navigation/native';

import type {
  NativeStackNavigationProp,
} from '@react-navigation/native-stack';

import { mockAppData } from '../../../mock';

import type {
  RootStackParamList,
} from '../../../navigation/NavigationTypes';

import type {
  BookingField,
} from '../types';

import {
  useAppDispatch,
  useAppSelector,
  addBooking,
} from '@monorepo/state';
import { useShellBridge } from '../../../hooks/useShellBridge';
import {
  DynamicBookingFields,
  type BookingValues,
} from '../components/DynamicBookingFields';

type DetailsRoute = RouteProp<
  RootStackParamList,
  'RestaurantDetails'
>;

type DetailsNavigation = NativeStackNavigationProp<
  RootStackParamList,
  'RestaurantDetails'
>;

const createBookingSchema = (
  fields: BookingField[],
) => {
  const shape: Record<string, Yup.AnySchema> = {
    seating: Yup.string().required('Please select a seating option.'),
    timeSlot: Yup.string().required('Please select a time slot.'),
  };

  fields.forEach((field) => {
    let rule: Yup.AnySchema;

    if (field.type === 'number') {
      rule = Yup.number()
        .typeError(`${field.label} must be a valid number.`);

      if (field.min !== undefined) {
        rule = (rule as Yup.NumberSchema).min(
          field.min,
          `${field.label} must be at least ${field.min}.`,
        );
      }

      if (field.max !== undefined) {
        rule = (rule as Yup.NumberSchema).max(
          field.max,
          `${field.label} cannot exceed ${field.max}.`,
        );
      }

      if (field.field === 'phone') {
        rule = (rule as Yup.NumberSchema)
          .integer('Enter a valid 10-digit mobile number.')
          .test(
            'phone-length',
            'Enter a valid 10-digit mobile number.',
            (value) => value === undefined || /^\d{10}$/.test(String(value)),
          );
      }
    } else if (field.type === 'boolean') {
      rule = Yup.boolean();

      if (field.required) {
        rule = (rule as Yup.BooleanSchema).oneOf(
          [true],
          `${field.label} is required.`,
        );
      }
    } else if (field.type === 'select') {
      rule = Yup.string();

      if (field.options?.length) {
        rule = (rule as Yup.StringSchema).oneOf(
          field.options,
          `${field.label} is invalid.`,
        );
      }
    } else {
      rule = Yup.string();
    }

    if (field.required) {
      rule = rule.required(`${field.label} is required.`);
    }

    shape[field.field] = rule;
  });

  return Yup.object().shape(shape);
};

export default function RestaurantDetailsScreen() {
  const dispatch = useAppDispatch();
  const { eventBus } = useShellBridge();

  const navigation = useNavigation<DetailsNavigation>();

  const route = useRoute<DetailsRoute>();

  const { venueId } = route.params;

  const restaurant = mockAppData.restaurants.find(
    (item) => item.venueId === venueId,
  );

  const bookings = useAppSelector(
    (state) => state.booking.bookings,
  );

  const bookingSubmitted = useRef(false);

  const initialValues: BookingValues = {
    seating: '',
    timeSlot: '',
  };

  restaurant?.bookingSchema.forEach((field) => {
    initialValues[field.field] =
      field.type === 'boolean' ? false : '';
  });

  const formik = useFormik<BookingValues>({
    enableReinitialize: true,
    initialValues,
    validationSchema: createBookingSchema(
      restaurant?.bookingSchema ?? [],
    ),
    onSubmit: (values, helpers) => {
      if (bookingSubmitted.current) {
        return;
      }

      const selectedSeating = String(values.seating);
      const selectedSlot = String(values.timeSlot);
      const bookingValues = Object.fromEntries(
        (restaurant?.bookingSchema ?? []).map((field) => [
          field.field,
          values[field.field],
        ]),
      );

      const duplicate = bookings.some(
        (booking) =>
          booking.venueId === restaurant?.venueId &&
          booking.seating === selectedSeating &&
          booking.timeSlot === selectedSlot &&
          JSON.stringify(booking.bookingValues) ===
            JSON.stringify(bookingValues),
      );

      if (duplicate) {
        helpers.setSubmitting(false);
        Alert.alert(
          'Booking Already Exists',
          'This booking has already been created.',
        );
        return;
      }

      bookingSubmitted.current = true;
      helpers.setSubmitting(true);

      const bookingId = `DINE-${Date.now()}`;

      try {
        dispatch(
          addBooking({
            bookingId,
            venueId: restaurant!.venueId,
            restaurantName: restaurant!.name,
            seating: selectedSeating,
            timeSlot: selectedSlot,
            bookingValues,
            status: 'CONFIRMED',
            createdAt: new Date().toISOString(),
          }),
        );

        eventBus.publish({
          type: 'BOOKING_COMPLETED',
          payload: {
            bookingId,
            restaurantName: restaurant!.name,
          },
        });

        navigation.replace('BookingConfirmation', {
          bookingId,
        });
      } catch {
        bookingSubmitted.current = false;
        helpers.setSubmitting(false);
        Alert.alert(
          'Booking Failed',
          'Unable to create your booking. Please try again.',
        );
      }
    },
  });

  // Restaurant not found
  if (!restaurant) {
    return (
      <View style={styles.center}>
        <Text style={styles.notFoundTitle}>
          Restaurant not found
        </Text>

        <Text style={styles.notFoundText}>
          This restaurant is currently unavailable.
        </Text>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>
            Go Back
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 96 : 0}
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="interactive"
        automaticallyAdjustKeyboardInsets
      >
      {/* Restaurant Information */}
      <View style={styles.restaurantHeader}>
        <Text style={styles.eyebrow}>
          RESTAURANT DETAILS
        </Text>

        <Text style={styles.title}>
          {restaurant.name}
        </Text>

        <Text style={styles.subtitle}>
          📍 {restaurant.locality}
        </Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.info}>
          Category: {restaurant.category}
        </Text>

        <Text style={styles.info}>
          Food ordering:{' '}
          {restaurant.supportsFoodOrder
            ? 'Available'
            : 'Not available'}
        </Text>
      </View>

      {/* Seating Selection */}
      <Text style={styles.sectionTitle}>
        Select Seating
      </Text>

      <View style={styles.optionsContainer}>
        {restaurant.seatingOptions.map((seating) => (
          <TouchableOpacity
            key={seating}
            style={[
              styles.option,
              formik.values.seating === seating &&
                styles.selectedOption,
            ]}
            onPress={() => {
              formik.setFieldValue('seating', seating);
              formik.setFieldTouched('seating', true);
            }}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.optionText,
                formik.values.seating === seating &&
                  styles.selectedOptionText,
              ]}
            >
              {seating}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      {formik.touched.seating && formik.errors.seating ? (
        <Text style={styles.fieldError}>
          {formik.errors.seating}
        </Text>
      ) : null}

      {/* Time Slot Selection */}
      <Text style={styles.sectionTitle}>
        Select Time Slot
      </Text>

      <View style={styles.optionsContainer}>
        {restaurant.timeSlots.map((slot) => (
          <TouchableOpacity
            key={slot}
            style={[
              styles.option,
              formik.values.timeSlot === slot &&
                styles.selectedOption,
            ]}
            onPress={() => {
              formik.setFieldValue('timeSlot', slot);
              formik.setFieldTouched('timeSlot', true);
            }}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.optionText,
                formik.values.timeSlot === slot &&
                  styles.selectedOptionText,
              ]}
            >
              {slot}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      {formik.touched.timeSlot && formik.errors.timeSlot ? (
        <Text style={styles.fieldError}>
          {formik.errors.timeSlot}
        </Text>
      ) : null}

      {/* Dynamic Booking Information */}
      <Text style={styles.sectionTitle}>
        Booking Information
      </Text>

      <DynamicBookingFields
        fields={restaurant.bookingSchema}
        formik={formik}
      />

      {/* Booking Button */}
      <TouchableOpacity
        style={[
          styles.bookButton,
          formik.isSubmitting && styles.disabledButton,
        ]}
        onPress={() => formik.submitForm()}
        disabled={formik.isSubmitting}
        activeOpacity={0.85}
      >
        {formik.isSubmitting ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={styles.bookButtonText}>
            Continue Booking
          </Text>
        )}
      </TouchableOpacity>

      <Text style={styles.footerText}>
        Please review your booking details before confirming.
      </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },

  content: {
    padding: 20,
    paddingBottom: 120,
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#F8FAFC',
  },

  notFoundTitle: {
    fontSize: 21,
    fontWeight: '800',
    color: '#0F172A',
  },

  notFoundText: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 8,
  },

  backButton: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 24,
    paddingVertical: 13,
    borderRadius: 12,
    marginTop: 20,
  },

  backButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },

  restaurantHeader: {
    marginBottom: 20,
  },

  eyebrow: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.5,
    color: '#64748B',
    marginBottom: 8,
  },

  title: {
    fontSize: 25,
    fontWeight: '800',
    color: '#172554',
  },

  subtitle: {
    marginTop: 8,
    color: '#64748B',
    fontSize: 14,
  },

  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  info: {
    fontSize: 14,
    marginBottom: 8,
    color: '#475569',
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    marginTop: 25,
    marginBottom: 14,
    color: '#172554',
  },

  fieldContainer: {
    marginBottom: 18,
  },

  label: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 9,
    color: '#334155',
  },
  fieldError: {
    color: '#DC2626',
    fontSize: 12,
    marginTop: 6,
  },

  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 13,
    fontSize: 15,
    color: '#0F172A',
  },

  switchRow: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  switchText: {
    color: '#475569',
    fontSize: 14,
  },

  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },

  option: {
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  selectedOption: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },

  optionText: {
    color: '#334155',
    fontSize: 13,
    fontWeight: '600',
  },

  selectedOptionText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },

  bookButton: {
    backgroundColor: '#2563EB',
    padding: 17,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 28,
    minHeight: 54,
    justifyContent: 'center',
  },

  disabledButton: {
    opacity: 0.6,
  },

  bookButtonText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 16,
  },

  footerText: {
    fontSize: 12,
    color: '#94A3B8',
    textAlign: 'center',
    marginTop: 16,
    lineHeight: 19,
  },
});
