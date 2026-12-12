import React from 'react';
import {
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import type { FormikProps } from 'formik';

import type { BookingField } from '../types';

export type BookingValues = Record<
  string,
  string | number | boolean
>;

interface Props {
  fields: BookingField[];
  formik: FormikProps<BookingValues>;
}

function DynamicBookingFieldsComponent({
  fields,
  formik,
}: Props) {
  return (
    <>
      {fields.map((field) => {
        const value = formik.values[field.field];
        const error =
          formik.touched[field.field] && formik.errors[field.field];

        return (
          <View key={field.field} style={styles.fieldContainer}>
            <Text style={styles.label}>
              {field.label}
              {field.required ? ' *' : ''}
            </Text>

            {(field.type === 'number' ||
              field.type === 'text') && (
              <TextInput
                style={styles.input}
                value={value === undefined ? '' : String(value)}
                placeholder={`Enter ${field.label.toLowerCase()}`}
                placeholderTextColor="#94A3B8"
                keyboardType={
                  field.field === 'phone'
                    ? 'phone-pad'
                    : field.type === 'number'
                      ? 'numeric'
                      : 'default'
                }
                maxLength={field.maxLength}
                onChangeText={(text) => {
                  if (
                    field.type === 'number' &&
                    text &&
                    !/^\d+$/.test(text)
                  ) {
                    return;
                  }

                  formik.setFieldValue(
                    field.field,
                    field.type === 'number' && text !== ''
                      ? Number(text)
                      : text,
                  );
                }}
                onBlur={formik.handleBlur(field.field)}
              />
            )}

            {field.type === 'boolean' && (
              <View style={styles.switchRow}>
                <Text style={styles.switchText}>
                  {value === true ? 'Confirmed' : 'Not confirmed'}
                </Text>
                <Switch
                  value={value === true}
                  onValueChange={(checked) => {
                    formik.setFieldValue(field.field, checked);
                    formik.setFieldTouched(field.field, true);
                  }}
                  trackColor={{
                    false: '#CBD5E1',
                    true: '#93C5FD',
                  }}
                  thumbColor={
                    value === true ? '#2563EB' : '#F8FAFC'
                  }
                />
              </View>
            )}

            {field.type === 'select' && (
              <View style={styles.optionsContainer}>
                {(field.options ?? []).map((option) => (
                  <TouchableOpacity
                    key={option}
                    style={[
                      styles.option,
                      value === option && styles.selectedOption,
                    ]}
                    onPress={() => {
                      formik.setFieldValue(field.field, option);
                      formik.setFieldTouched(field.field, true);
                    }}
                    activeOpacity={0.8}
                  >
                    <Text
                      style={[
                        styles.optionText,
                        value === option && styles.selectedOptionText,
                      ]}
                    >
                      {option}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {typeof error === 'string' ? (
              <Text style={styles.fieldError}>{error}</Text>
            ) : null}
          </View>
        );
      })}
    </>
  );
}

export const DynamicBookingFields = React.memo(
  DynamicBookingFieldsComponent,
);

const styles = StyleSheet.create({
  fieldContainer: {
    marginBottom: 18,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 9,
    color: '#334155',
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: '#1E293B',
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  switchText: {
    color: '#334155',
  },
  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  option: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  selectedOption: {
    backgroundColor: '#DBEAFE',
    borderColor: '#2563EB',
  },
  optionText: {
    color: '#334155',
  },
  selectedOptionText: {
    color: '#1D4ED8',
    fontWeight: '700',
  },
  fieldError: {
    color: '#DC2626',
    fontSize: 12,
    marginTop: 6,
  },
});
