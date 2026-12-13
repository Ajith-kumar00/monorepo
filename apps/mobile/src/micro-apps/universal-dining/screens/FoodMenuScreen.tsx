
import React, { useEffect, useMemo, useState } from 'react';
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
  type RouteProp,
} from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  useAppDispatch,
  useAppSelector,
  updateBookingFoodOrder
} from '@monorepo/state';

import { mockAppData } from '../../../mock';
import type { RootStackParamList } from '../../../navigation/NavigationTypes';
import type { MenuItem } from '../types';
import { MenuCatalog } from '../components/MenuCatalog';
import { useShellBridge } from '../../../hooks/useShellBridge';


type FoodMenuRoute = RouteProp<RootStackParamList, 'FoodMenu'>;

interface CartItem {
  item: MenuItem;
  quantity: number;
  customization?: string;
}

type FoodMenuNavigation = NativeStackNavigationProp<
  RootStackParamList,
  'FoodMenu'
>;

export default function FoodMenuScreen() {
  const route = useRoute<FoodMenuRoute>();
  const navigation = useNavigation<FoodMenuNavigation>();
  const { venueId, bookingId, orderMode = 'PRE_ORDER' } = route.params;
  const dispatch = useAppDispatch();
  const { eventBus } = useShellBridge();

  const bookingExists = useAppSelector((state) =>
    state.booking.bookings.some(
      (booking) => booking.bookingId === bookingId,
    ),
  );

  const existingBooking = useAppSelector((state) =>
    state.booking.bookings.find(
      (booking) => booking.bookingId === bookingId,
    ),
  );

  const restaurant = mockAppData.restaurants.find(
    (item) => item.venueId === venueId,
  );

  const foodOrdering = restaurant?.foodOrdering;
  const isOrderingEnabled =
    (foodOrdering?.enabled ?? restaurant?.supportsFoodOrder) === true &&
    (foodOrdering?.modes.length
      ? foodOrdering.modes.includes(orderMode)
      : restaurant?.supportsFoodOrder === true);
  const taxRate = foodOrdering?.taxRate ?? 0.05;

  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedCustomizations, setSelectedCustomizations] =
    useState<Record<string, string>>({});

  useEffect(() => {
    if (!restaurant || !existingBooking?.orderedItems?.length) {
      setCart([]);
      setSelectedCustomizations({});
      return;
    }

    const savedCart: CartItem[] = existingBooking.orderedItems.reduce<CartItem[]>(
      (items, orderedItem) => {
        const menuItem = restaurant.menu.find(
          (item) => item.itemId === orderedItem.itemId,
        );

        if (!menuItem) {
          return items;
        }

        items.push({
          item: menuItem,
          quantity: orderedItem.quantity,
          customization: orderedItem.customization,
        });
        return items;
      },
      [],
    );

    setCart(savedCart);
    setSelectedCustomizations(
      Object.fromEntries(
        savedCart
          .filter((item) => item.customization)
          .map((item) => [
            item.item.itemId,
            item.customization as string,
          ]),
      ),
    );
  }, [bookingId, restaurant, existingBooking?.orderedItems]);

  const categories = useMemo(
    () => ['All', ...new Set(restaurant?.menu.map((item) => item.category) ?? [])],
    [restaurant],
  );

  const filteredItems = useMemo(
    () =>
      restaurant?.menu.filter(
        (item) =>
          selectedCategory === 'All' ||
          item.category === selectedCategory,
      ) ?? [],
    [restaurant, selectedCategory],
  );

  const getItemPrice = (item: MenuItem, customization?: string) => {
    const match = customization?.match(/\(\+₹(\d+(?:\.\d+)?)\)/);
    return item.price + (match ? Number(match[1]) : 0);
  };

  const addToCart = (item: MenuItem) => {
    const customization = selectedCustomizations[item.itemId];

    setCart((current) => {
      const existing = current.find(
        (cartItem) =>
          cartItem.item.itemId === item.itemId &&
          cartItem.customization === customization,
      );

      if (existing) {
        return current.map((cartItem) =>
          cartItem === existing
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem,
        );
      }

      return [
        ...current,
        { item, quantity: 1, customization },
      ];
    });
  };

  const changeQuantity = (
    itemId: string,
    customization: string | undefined,
    change: number,
  ) => {
    setCart((current) =>
      current
        .map((cartItem) =>
          cartItem.item.itemId === itemId &&
          cartItem.customization === customization
            ? {
                ...cartItem,
                quantity: cartItem.quantity + change,
              }
            : cartItem,
        )
        .filter((cartItem) => cartItem.quantity > 0),
    );
  };

  const subtotal = cart.reduce(
    (sum, cartItem) =>
      sum +
      getItemPrice(cartItem.item, cartItem.customization) *
        cartItem.quantity,
    0,
  );

  const tax = Number((subtotal * taxRate).toFixed(2));
  const totalAmount = Number((subtotal + tax).toFixed(2));

  const saveOrder = () => {
    if (!bookingExists) {
      Alert.alert('Booking not found', 'Please check your booking reference.');
      return;
    }

    if (cart.length === 0) {
      Alert.alert('Cart is empty', 'Please add at least one food item.');
      return;
    }

    dispatch(
      updateBookingFoodOrder({
        bookingId,
        orderedItems: cart.map((cartItem) => ({
          itemId: cartItem.item.itemId,
          name: cartItem.item.name,
          quantity: cartItem.quantity,
          price: getItemPrice(
            cartItem.item,
            cartItem.customization,
          ),
          customization: cartItem.customization,
        })),
        subtotal,
        tax,
        totalAmount,
        foodOrderMode: orderMode,
        taxRate,
      }),
    );

    eventBus.publish({
      type: 'ORDER_SAVED',
      payload: {
        bookingId,
        orderMode,
        totalAmount,
      },
    });

    Alert.alert(
      orderMode === 'TABLE_ORDER'
        ? 'Table order saved'
        : 'Pre-order saved',
      'Your food order has been added to your booking.',
      [
        {
          text: 'View Booking',
          onPress: () =>
            navigation.replace('BookingDetails', { bookingId }),
        },
      ],
    );
  };

  if (!restaurant || !isOrderingEnabled) {
    return (
      <View style={styles.container}>
        <Text style={styles.emptyTitle}>
          Food ordering is unavailable
        </Text>
        <Text style={styles.emptyText}>
          This restaurant does not support this ordering mode.
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <Text style={styles.title}>Food Menu</Text>
      <Text style={styles.restaurantName}>{restaurant.name}</Text>

      <MenuCatalog
        categories={categories}
        selectedCategory={selectedCategory}
        items={filteredItems}
        selectedCustomizations={selectedCustomizations}
        onCategoryChange={setSelectedCategory}
        onCustomizationChange={(itemId, option) =>
          setSelectedCustomizations((current) => ({
            ...current,
            [itemId]: option,
          }))
        }
        onAdd={addToCart}
      />

      <View style={styles.cartCard}>
        <Text style={styles.cartTitle}>
          Your Cart ({cart.reduce((sum, item) => sum + item.quantity, 0)})
        </Text>

        {cart.length === 0 ? (
          <Text style={styles.emptyText}>Your cart is empty.</Text>
        ) : (
          cart.map((cartItem) => (
            <View
              key={`${cartItem.item.itemId}-${cartItem.customization ?? ''}`}
              style={styles.cartRow}
            >
              <View style={styles.cartInfo}>
                <Text style={styles.foodName}>
                  {cartItem.item.name}
                </Text>
                {cartItem.customization ? (
                  <Text style={styles.detail}>
                    {cartItem.customization}
                  </Text>
                ) : null}
                <Text style={styles.detail}>
                  ₹{getItemPrice(
                    cartItem.item,
                    cartItem.customization,
                  ).toFixed(2)}
                </Text>
              </View>

              <View style={styles.quantityControls}>
                <TouchableOpacity
                  onPress={() =>
                    changeQuantity(
                      cartItem.item.itemId,
                      cartItem.customization,
                      -1,
                    )
                  }
                  style={styles.quantityButton}
                >
                  <Text>−</Text>
                </TouchableOpacity>

                <Text style={styles.quantity}>
                  {cartItem.quantity}
                </Text>

                <TouchableOpacity
                  onPress={() =>
                    changeQuantity(
                      cartItem.item.itemId,
                      cartItem.customization,
                      1,
                    )
                  }
                  style={styles.quantityButton}
                >
                  <Text>+</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}

        <View style={styles.totalRow}>
          <Text>Subtotal</Text>
          <Text>₹{subtotal.toFixed(2)}</Text>
        </View>
        <View style={styles.totalRow}>
          <Text>{`Tax (${(taxRate * 100).toFixed(
            Number.isInteger(taxRate * 100) ? 0 : 2,
          )}%`}</Text>
          <Text>₹{tax.toFixed(2)}</Text>
        </View>
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalAmount}>
            ₹{totalAmount.toFixed(2)}
          </Text>
        </View>

        <TouchableOpacity
          style={[
            styles.saveButton,
            cart.length === 0 && styles.disabledButton,
          ]}
          disabled={cart.length === 0}
          onPress={saveOrder}
        >
          <Text style={styles.saveButtonText}>
            {orderMode === 'TABLE_ORDER'
              ? 'Save Table Order'
              : 'Save Pre-order'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F8FA',
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#202124',
  },
  restaurantName: {
    fontSize: 16,
    color: '#666666',
    marginTop: 6,
  },
  categoryList: {
    marginVertical: 18,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    marginRight: 8,
  },
  selectedCategory: {
    backgroundColor: '#1D4ED8',
  },
  categoryText: {
    color: '#333333',
    fontWeight: '600',
  },
  selectedCategoryText: {
    color: '#FFFFFF',
  },
  foodCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 14,
  },
  foodHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  foodInfo: {
    flex: 1,
  },
  foodName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#202124',
  },
  dietary: {
    marginTop: 7,
    fontSize: 12,
  },
  price: {
    marginTop: 7,
    fontWeight: '700',
    color: '#202124',
  },
  customizationSection: {
    marginTop: 14,
  },
  customizationTitle: {
    fontWeight: '600',
    marginBottom: 8,
  },
  optionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  optionText: {
    color: '#555555',
  },
  addButton: {
    backgroundColor: '#1D4ED8',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 14,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  cartCard: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 12,
    marginTop: 10,
  },
  cartTitle: {
    fontSize: 19,
    fontWeight: '700',
    marginBottom: 14,
  },
  cartRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  cartInfo: {
    flex: 1,
  },
  detail: {
    color: '#666666',
    marginTop: 5,
    fontSize: 13,
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  quantityButton: {
    backgroundColor: '#EEEEEE',
    width: 30,
    height: 30,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 6,
  },
  quantity: {
    fontWeight: '700',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  totalLabel: {
    fontWeight: '700',
    fontSize: 16,
  },
  totalAmount: {
    fontWeight: '700',
    fontSize: 16,
    color: '#1D4ED8',
  },
  saveButton: {
    backgroundColor: '#16A34A',
    padding: 14,
    borderRadius: 9,
    alignItems: 'center',
    marginTop: 18,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  disabledButton: {
    opacity: 0.5,
  },
  emptyText: {
    color: '#777777',
    marginVertical: 8,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 40,
  },
});
