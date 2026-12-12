import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import type { MenuItem } from '../types';

interface Props {
  categories: string[];
  selectedCategory: string;
  items: MenuItem[];
  selectedCustomizations: Record<string, string>;
  onCategoryChange: (category: string) => void;
  onCustomizationChange: (itemId: string, option: string) => void;
  onAdd: (item: MenuItem) => void;
}

function MenuCatalogComponent({
  categories,
  selectedCategory,
  items,
  selectedCustomizations,
  onCategoryChange,
  onCustomizationChange,
  onAdd,
}: Props) {
  return (
    <>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoryList}
      >
        {categories.map((category) => (
          <TouchableOpacity
            key={category}
            style={[
              styles.categoryButton,
              selectedCategory === category && styles.selectedCategory,
            ]}
            onPress={() => onCategoryChange(category)}
          >
            <Text
              style={[
                styles.categoryText,
                selectedCategory === category &&
                  styles.selectedCategoryText,
              ]}
            >
              {category}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {items.map((item) => (
        <View key={item.itemId} style={styles.foodCard}>
          <Text style={styles.foodName}>{item.name}</Text>
          <Text style={styles.dietary}>
            {item.dietary === 'VEG' ? '🟢 VEG' : '🔴 NON-VEG'}
          </Text>
          <Text style={styles.price}>₹{item.price.toFixed(2)}</Text>

          {item.customizations?.length ? (
            <View style={styles.customizationSection}>
              <Text style={styles.customizationTitle}>
                Choose customization
              </Text>
              {item.customizations.map((option) => (
                <TouchableOpacity
                  key={option}
                  style={styles.optionRow}
                  onPress={() =>
                    onCustomizationChange(item.itemId, option)
                  }
                >
                  <Text style={styles.optionText}>{option}</Text>
                  <Text style={styles.optionText}>
                    {selectedCustomizations[item.itemId] === option
                      ? '●'
                      : '○'}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          ) : null}

          <TouchableOpacity
            style={styles.addButton}
            onPress={() => onAdd(item)}
          >
            <Text style={styles.addButtonText}>Add to Cart</Text>
          </TouchableOpacity>
        </View>
      ))}
    </>
  );
}

export const MenuCatalog = React.memo(MenuCatalogComponent);

const styles = StyleSheet.create({
  categoryList: {
    marginTop: 16,
  },
  categoryButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DDE3EA',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginRight: 8,
  },
  selectedCategory: {
    backgroundColor: '#1D4ED8',
    borderColor: '#1D4ED8',
  },
  categoryText: {
    color: '#555555',
  },
  selectedCategoryText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  foodCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginTop: 14,
  },
  foodName: {
    color: '#202124',
    fontSize: 16,
    fontWeight: '700',
  },
  dietary: {
    marginTop: 6,
    color: '#666666',
  },
  price: {
    marginTop: 6,
    color: '#1D4ED8',
    fontWeight: '700',
  },
  customizationSection: {
    marginTop: 12,
  },
  customizationTitle: {
    color: '#202124',
    fontWeight: '700',
    marginBottom: 6,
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
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 12,
    paddingVertical: 12,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});
