
import type { AppMockData } from '../micro-apps/universal-dining/types';

export const mockAppData: AppMockData = {
  shellConfig: {
    widgets: [
      {
        id: 'w_1',
        type: 'PROMO_CAROUSEL',
        data: [
          {
            bannerId: 'b1',
            title: 'Book & Pre-Order at Bayview Rooftop',
            deepLink: 'superapp://dining/rest_lounge_01',
          },
          {
            bannerId: 'b2',
            title: 'Weekend Grand Buffet — Book Now',
            deepLink: 'superapp://dining/rest_buffet_01',
          },
        ],
      },
      {
        id: 'w_2',
        type: 'MICRO_APP_GRID',
        apps: [
          {
            appId: 'universal_dining',
            name: 'Dine & Order',
            icon: 'utensils',
            enabled: true,
          },
          {
            appId: 'bill_pay',
            name: 'Pay Bills',
            icon: 'receipt',
            enabled: false,
          },
        ],
      },
    ],
  },

  restaurants: [
    {
      venueId: 'rest_lounge_01',
      name: 'Bayview Rooftop & Grill',
      category: 'ROOFTOP_LOUNGE',
      locality: 'ECR, Chennai',
      cuisine: ['Indian', 'Continental'],
      supportsFoodOrder: true,
      foodOrdering: {
        enabled: true,
        modes: ['PRE_ORDER', 'TABLE_ORDER'],
        taxRate: 0.05,
      },
      seatingOptions: [
        'Sunset Deck',
        'Poolside Cabana',
        'Indoor AC',
      ],
      timeSlots: ['07:00 PM', '08:30 PM', '10:00 PM'],
      bookingSchema: [
        {
          field: 'guestCount',
          label: 'Number of Guests',
          type: 'number',
          required: true,
          min: 1,
          max: 6,
        },
        {
          field: 'phone',
          label: '10-Digit Mobile Number',
          type: 'number',
          required: true,
          maxLength: 10,
        },
        {
          field: 'isAbove21',
          label: 'Confirm all guests are 21+',
          type: 'boolean',
          required: true,
        },
      ],
      menu: [
        {
          itemId: 'm_101',
          category: 'Starters',
          name: 'Chargrilled Paneer Tikka',
          price: 340,
          dietary: 'VEG',
          customizations: ['Mild', 'Medium', 'Spicy'],
        },
        {
          itemId: 'm_102',
          category: 'Mains',
          name: 'Coastal Prawn Curry & Appam',
          price: 580,
          dietary: 'NON_VEG',
          customizations: [
            'Regular',
            'Extra Appam (+₹60)',
          ],
        },
        {
          itemId: 'm_103',
          category: 'Beverages',
          name: 'Smoked Kokum Cooler',
          price: 220,
          dietary: 'VEG',
        },
      ],
    },

    {
      venueId: 'rest_buffet_01',
      name: 'Spice Route Grand Buffet',
      category: 'BUFFET',
      locality: 'Anna Nagar, Chennai',
      cuisine: ['Indian', 'Asian'],
      supportsFoodOrder: false,
      foodOrdering: {
        enabled: false,
        modes: [],
        taxRate: 0,
      },
      seatingOptions: [
        'Family Hall',
        'Window Booth',
      ],
      timeSlots: [
        '12:30 PM',
        '01:45 PM',
        '07:30 PM',
        '09:00 PM',
      ],
      bookingSchema: [
        {
          field: 'adults',
          label: 'Adults',
          type: 'number',
          required: true,
          min: 1,
          max: 12,
        },
        {
          field: 'kids',
          label: 'Kids (Under 10)',
          type: 'number',
          required: false,
          min: 0,
          max: 6,
        },
        {
          field: 'occasion',
          label: 'Special Occasion',
          type: 'select',
          options: [
            'None',
            'Birthday',
            'Anniversary',
            'Team Dinner',
          ],
          required: false,
        },
      ],
      menu: [],
    },
  ],
};
