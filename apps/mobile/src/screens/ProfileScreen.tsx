
import React from 'react';
import {
  Alert,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import {
  logout,
  useAppDispatch,
  useAppSelector,
} from '@monorepo/state';

const ProfileScreen = () => {
  const dispatch = useAppDispatch();
  const auth = useAppSelector((state) => state.auth);
  const displayName = auth.user?.name ?? 'Guest';
  const avatarInitial = displayName.charAt(0).toUpperCase();

  const menuItems = [
    { icon: '👤', title: 'Personal Information' },
    { icon: '📍', title: 'Saved Addresses' },
    { icon: '💳', title: 'Payment Methods' },
    { icon: '🔔', title: 'Notifications' },
    { icon: '❓', title: 'Help & Support' },
    { icon: '⚙️', title: 'Settings' },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.heading}>My Profile</Text>
          <Text style={styles.subtitle}>
            Manage your account and preferences
          </Text>
        </View>

        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{avatarInitial}</Text>
          </View>

          <View style={styles.profileInfo}>
            <Text style={styles.name}>
              {auth.isAuthenticated ? `Welcome, ${displayName}` : 'Welcome!'}
            </Text>
            <Text style={styles.email}>
              {auth.user?.city
                ? `Dining in ${auth.user.city}`
                : 'Manage your restaurant account'}
            </Text>
          </View>

          <Text style={styles.arrow}>›</Text>
        </View>

        <Text style={styles.sectionTitle}>Account Settings</Text>

        <View style={styles.menuCard}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={item.title}
              style={[
                styles.menuItem,
                index !== menuItems.length - 1 &&
                  styles.menuBorder,
              ]}
              activeOpacity={0.7}
              onPress={() => {
                // Connect the relevant screen or action later.
              }}
            >
              <Text style={styles.menuIcon}>{item.icon}</Text>

              <Text style={styles.menuTitle}>
                {item.title}
              </Text>

              <Text style={styles.arrow}>›</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={styles.logoutButton}
          activeOpacity={0.8}
          onPress={() => {
            Alert.alert(
              'Log Out',
              'Are you sure you want to log out?',
              [
                { text: 'Cancel', style: 'cancel' },
                {
                  text: 'Log Out',
                  style: 'destructive',
                  onPress: () => dispatch(logout()),
                },
              ],
            );
          }}
        >
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>

        <Text style={styles.version}>Version 1.0.0</Text>
      </ScrollView>
    </View>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 20,
  },
  heading: {
    fontSize: 26,
    fontWeight: '800',
    color: '#0F172A',
  },
  subtitle: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 5,
  },
  profileCard: {
    marginHorizontal: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
  },
  avatar: {
    width: 55,
    height: 55,
    borderRadius: 28,
    backgroundColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 24,
    fontWeight: '800',
    color: '#2563EB',
  },
  profileInfo: {
    flex: 1,
    marginLeft: 14,
  },
  name: {
    fontSize: 17,
    fontWeight: '700',
    color: '#0F172A',
  },
  email: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    marginHorizontal: 20,
    marginTop: 28,
    marginBottom: 12,
  },
  menuCard: {
    marginHorizontal: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    paddingHorizontal: 16,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 17,
  },
  menuBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  menuIcon: {
    fontSize: 20,
    width: 38,
  },
  menuTitle: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: '#334155',
  },
  arrow: {
    fontSize: 25,
    color: '#94A3B8',
  },
  logoutButton: {
    marginHorizontal: 20,
    marginTop: 25,
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
    backgroundColor: '#FEE2E2',
  },
  logoutText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#DC2626',
  },
  version: {
    textAlign: 'center',
    color: '#94A3B8',
    fontSize: 12,
    marginVertical: 25,
  },
});
