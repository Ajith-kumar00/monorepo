import React from 'react';
import { StyleSheet, View } from 'react-native';

type TabName = 'Home' | 'Explore' | 'Bookings' | 'Profile';

interface Props {
  name: TabName;
  color: string;
  focused: boolean;
}

export default function BottomTabIcon({
  name,
  color,
  focused,
}: Props) {
  return (
    <View
      style={[
        styles.icon,
        focused ? styles.focused : styles.inactive,
      ]}
      accessibilityElementsHidden
      importantForAccessibility="no"
    >
      {name === 'Home' ? (
        <View style={[styles.home, { borderColor: color }]}>
          <View style={[styles.homeDoor, { backgroundColor: color }]} />
        </View>
      ) : null}

      {name === 'Explore' ? (
        <View style={[styles.compass, { borderColor: color }]}>
          <View
            style={[
              styles.compassNeedle,
              { backgroundColor: color, transform: [{ rotate: '35deg' }] },
            ]}
          />
        </View>
      ) : null}

      {name === 'Bookings' ? (
        <View style={[styles.calendar, { borderColor: color }]}>
          <View style={[styles.calendarHeader, { backgroundColor: color }]} />
          <View style={[styles.calendarRingLeft, { backgroundColor: color }]} />
          <View style={[styles.calendarRingRight, { backgroundColor: color }]} />
        </View>
      ) : null}

      {name === 'Profile' ? (
        <View style={styles.profile}>
          <View style={[styles.profileHead, { backgroundColor: color }]} />
          <View style={[styles.profileBody, { backgroundColor: color }]} />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  icon: {
    width: 42,
    height: 30,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  focused: {
    backgroundColor: '#EFF6FF',
  },
  inactive: {
    backgroundColor: 'transparent',
  },
  home: {
    width: 20,
    height: 16,
    borderWidth: 2,
    borderTopWidth: 0,
    borderRadius: 2,
    marginTop: 5,
    alignItems: 'center',
  },
  homeDoor: {
    width: 6,
    height: 8,
    marginTop: 6,
    borderRadius: 2,
  },
  compass: {
    width: 21,
    height: 21,
    borderWidth: 2,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  compassNeedle: {
    width: 3,
    height: 13,
    borderRadius: 2,
  },
  calendar: {
    width: 20,
    height: 19,
    borderWidth: 2,
    borderRadius: 3,
  },
  calendarHeader: {
    height: 4,
  },
  calendarRingLeft: {
    position: 'absolute',
    width: 2,
    height: 5,
    left: 4,
    top: -5,
  },
  calendarRingRight: {
    position: 'absolute',
    width: 2,
    height: 5,
    right: 4,
    top: -5,
  },
  profile: {
    alignItems: 'center',
  },
  profileHead: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  profileBody: {
    width: 18,
    height: 9,
    borderTopLeftRadius: 9,
    borderTopRightRadius: 9,
    marginTop: 2,
  },
});
