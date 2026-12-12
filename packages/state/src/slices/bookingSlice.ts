
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface BookingFoodItem {
  itemId: string;
  name: string;
  quantity: number;
  price: number;
  customization?: string;
}

export interface Booking {
  bookingId: string;
  venueId: string;
  restaurantName: string;
  seating: string;
  timeSlot: string;
  bookingValues: Record<string, string | number | boolean>;
  status: 'CONFIRMED';
  createdAt: string;

  // Optional pre-order information
  orderedItems?: BookingFoodItem[];
  subtotal?: number;
  tax?: number;
  totalAmount?: number;
  foodOrderMode?: 'PRE_ORDER' | 'TABLE_ORDER';
  taxRate?: number;
}

interface BookingState {
  bookings: Booking[];
}

const initialState: BookingState = {
  bookings: [],
};

const bookingSlice = createSlice({
  name: 'booking',
  initialState,
  reducers: {
    addBooking: (state, action: PayloadAction<Booking>) => {
      const exists = state.bookings.some(
        (booking) => booking.bookingId === action.payload.bookingId,
      );

      if (!exists) {
        state.bookings.unshift(action.payload);
      }
    },
updateBookingFoodOrder: (
  state,
  action: PayloadAction<{
    bookingId: string;
    orderedItems: BookingFoodItem[];
    subtotal: number;
    tax: number;
    totalAmount: number;
    foodOrderMode?: 'PRE_ORDER' | 'TABLE_ORDER';
    taxRate?: number;
  }>,
) => {
  const booking = state.bookings.find(
    (item) => item.bookingId === action.payload.bookingId,
  );

  if (booking) {
    booking.orderedItems = action.payload.orderedItems;
    booking.subtotal = action.payload.subtotal;
    booking.tax = action.payload.tax;
    booking.totalAmount = action.payload.totalAmount;
    booking.foodOrderMode = action.payload.foodOrderMode;
    booking.taxRate = action.payload.taxRate;
  }
},
    cancelBookingFoodOrder: (
      state,
      action: PayloadAction<{ bookingId: string }>,
    ) => {
      const booking = state.bookings.find(
        (item) => item.bookingId === action.payload.bookingId,
      );

      if (booking) {
        booking.orderedItems = undefined;
        booking.subtotal = undefined;
        booking.tax = undefined;
        booking.totalAmount = undefined;
        booking.foodOrderMode = undefined;
        booking.taxRate = undefined;
      }
    },
    hydrateBookings: (state, action: PayloadAction<Booking[]>) => {
      state.bookings = action.payload;
    },

    clearBookings: (state) => {
      state.bookings = [];
    },
  },
});

export const {
  addBooking,
  hydrateBookings,
  clearBookings,
  updateBookingFoodOrder,
  cancelBookingFoodOrder,
} = bookingSlice.actions;

export default bookingSlice.reducer;
