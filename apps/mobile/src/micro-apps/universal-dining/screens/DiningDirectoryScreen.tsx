
import React, { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import type { Restaurant } from '../types';
import type { RootStackParamList } from '../../../navigation/NavigationTypes';
import { useGetRestaurantsQuery } from '../../../services/diningApi';
import ActionButton from '../../../components/ActionButton/ActionButton';

type NavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'DiningDirectory'
>;

const filters = [
  'ALL',
  'ROOFTOP_LOUNGE',
  'BUFFET',
  'FOOD_ORDER',
];

export default function DiningDirectoryScreen() {
  const navigation = useNavigation<NavigationProp>();

  const [search, setSearch] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('ALL');

  const {
    data: restaurants = [],
    isLoading,
    isError,
    refetch,
  } = useGetRestaurantsQuery();

  const filteredRestaurants = useMemo(() => {
    return restaurants.filter((restaurant) => {
      const matchesSearch =
        restaurant.name.toLowerCase().includes(search.toLowerCase()) ||
        restaurant.locality.toLowerCase().includes(search.toLowerCase()) ||
        restaurant.cuisine?.some((item) =>
          item.toLowerCase().includes(search.toLowerCase()),
        );

      const matchesCategory =
        selectedFilter === 'ALL' ||
        (selectedFilter === 'FOOD_ORDER'
          ? restaurant.supportsFoodOrder
          : restaurant.category === selectedFilter);

      return matchesSearch && matchesCategory;
    });
  }, [restaurants, search, selectedFilter]);

  const renderRestaurant = ({ item }: { item: Restaurant }) => (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.8}
      onPress={() =>
        navigation.navigate('RestaurantDetails', {
          venueId: item.venueId,
        })
      }
    >
      <View style={styles.cardHeader}>
        <View style={styles.restaurantIcon}>
          <Text style={styles.restaurantEmoji}>
            {item.category === 'ROOFTOP_LOUNGE' ? '🌆' : '🍽️'}
          </Text>
        </View>

        <View style={styles.restaurantInfo}>
          <Text style={styles.restaurantName}>{item.name}</Text>
          <Text style={styles.locality}>{item.locality}</Text>
          <Text style={styles.cuisine}>
            {item.cuisine?.join(' • ')}
          </Text>
        </View>
      </View>

      <View style={styles.cardFooter}>
        <Text style={styles.category}>
          {item.category.replace(/_/g, ' ')}
        </Text>

        <Text
          style={[
            styles.orderStatus,
            {
              color: item.supportsFoodOrder ? '#16834A' : '#B7791F',
            },
          ]}
        >
          {item.supportsFoodOrder
            ? 'Food Ordering Available'
            : 'Reservation Only'}
        </Text>
      </View>

      <Text style={styles.viewDetails}>View Details →</Text>
    </TouchableOpacity>
  );

  if (isLoading) {
    return (
      <View style={styles.centerState}>
        <ActivityIndicator size="large" color="#263C70" />
        <Text style={styles.stateText}>Loading restaurants...</Text>
      </View>
    );
  }

  if (isError) {
    return (
      <View style={styles.centerState}>
        <Text style={styles.stateText}>Unable to load restaurants.</Text>
        <ActionButton
          label="Try Again"
          onPress={refetch}
          buttonStyle={styles.retryButton}
          labelStyle={styles.retryText}
        />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>Discover Restaurants</Text>
      <Text style={styles.subtitle}>
        Find your favourite dining experience
      </Text>

      <TextInput
        style={styles.searchInput}
        placeholder="Search restaurant, cuisine or locality"
        placeholderTextColor="#888888"
        value={search}
        onChangeText={setSearch}
      />

      <FlatList
        horizontal
        data={filters}
        keyExtractor={(item) => item}
        showsHorizontalScrollIndicator={false}
        style={styles.filterList}
        renderItem={({ item }) => {
          const selected = selectedFilter === item;

          return (
            <TouchableOpacity
              style={[
                styles.filterButton,
                selected && styles.selectedFilter,
              ]}
              onPress={() => setSelectedFilter(item)}
            >
              <Text
                style={[
                  styles.filterText,
                  selected && styles.selectedFilterText,
                ]}
              >
                {item.replace(/_/g, ' ')}
              </Text>
            </TouchableOpacity>
          );
        }}
      />

      <FlatList
        data={filteredRestaurants}
        keyExtractor={(item) => item.venueId}
        renderItem={renderRestaurant}
        removeClippedSubviews
        initialNumToRender={8}
        maxToRenderPerBatch={8}
        windowSize={5}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No restaurants found.
          </Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F8FA',
    padding: 16,
  },
  centerState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F7F8FA',
  },
  stateText: {
    marginTop: 12,
    color: '#555555',
  },
  retryButton: {
    marginTop: 12,
    backgroundColor: '#263C70',
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  retryText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  heading: {
    fontSize: 24,
    fontWeight: '700',
    color: '#202124',
  },
  subtitle: {
    fontSize: 14,
    color: '#777777',
    marginTop: 6,
    marginBottom: 18,
  },
  searchInput: {
    height: 48,
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 12,
    paddingHorizontal: 14,
    backgroundColor: '#FFFFFF',
    fontSize: 14,
  },
  filterList: {
    maxHeight: 48,
    marginTop: 16,
    marginBottom: 16,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: 20,
    backgroundColor: '#EEEEEE',
    marginRight: 8,
  },
  selectedFilter: {
    backgroundColor: '#263C70',
  },
  filterText: {
    fontSize: 12,
    color: '#333333',
    fontWeight: '600',
  },
  selectedFilterText: {
    color: '#FFFFFF',
  },
  listContent: {
    paddingBottom: 24,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#EEEEEE',
  },
  cardHeader: {
    flexDirection: 'row',
  },
  restaurantIcon: {
    width: 58,
    height: 58,
    borderRadius: 12,
    backgroundColor: '#EEF2FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  restaurantEmoji: {
    fontSize: 28,
  },
  restaurantInfo: {
    flex: 1,
    marginLeft: 12,
  },
  restaurantName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#202124',
  },
  locality: {
    marginTop: 5,
    fontSize: 13,
    color: '#666666',
  },
  cuisine: {
    marginTop: 5,
    fontSize: 12,
    color: '#888888',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    marginTop: 16,
  },
  category: {
    fontSize: 11,
    color: '#555555',
    fontWeight: '600',
  },
  orderStatus: {
    fontSize: 11,
    fontWeight: '700',
  },
  viewDetails: {
    marginTop: 14,
    color: '#263C70',
    fontWeight: '700',
    textAlign: 'right',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    color: '#777777',
  },
});
