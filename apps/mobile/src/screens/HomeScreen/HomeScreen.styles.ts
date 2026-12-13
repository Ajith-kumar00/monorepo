import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FB',
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 40,
  },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },

  headerContent: {
    flex: 1,
  },

  headerEyebrow: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.5,
    color: '#64748B',
    marginBottom: 6,
  },

  headerTitle: {
    fontSize: 30,
    fontWeight: '800',
    color: '#172554',
  },

  headerSubtitle: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 5,
  },

  headerIcon: {
    width: 48,
    height: 48,
    backgroundColor: '#DBEAFE',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerEmoji: {
    fontSize: 24,
  },

  // Hero
  heroCard: {
    backgroundColor: '#172554',
    borderRadius: 22,
    padding: 22,
    marginBottom: 30,
    overflow: 'hidden',
    minHeight: 235,
  },

  heroBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#334A79',
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 20,
  },

  heroBadgeText: {
    color: '#BFDBFE',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
  },

  heroTitle: {
    color: '#FFFFFF',
    fontSize: 29,
    fontWeight: '800',
    lineHeight: 36,
    marginTop: 20,
  },

  heroDescription: {
    color: '#CBD5E1',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 9,
    maxWidth: '85%',
  },

  exploreButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 11,
    paddingHorizontal: 16,
    paddingVertical: 13,
    marginTop: 20,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
  },

  exploreButtonText: {
    color: '#1D4ED8',
    fontSize: 13,
    fontWeight: '700',
  },

  exploreArrow: {
    color: '#1D4ED8',
    fontSize: 19,
    marginLeft: 12,
  },

  heroDecoration: {
    position: 'absolute',
    right: 20,
    bottom: 12,
    fontSize: 75,
    color: '#334A79',
    opacity: 0.6,
  },

  // Section Headers
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
    marginTop: 4,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: '800',
    color: '#172554',
  },

  sectionSubtitle: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 5,
  },

  seeAll: {
    fontSize: 12,
    color: '#2563EB',
    fontWeight: '700',
  },

  // Booking Card
  bookingCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
    borderWidth: 1,
    borderColor: '#E8EDF5',
    elevation: 2,
    shadowColor: '#000000',
    shadowOpacity: 0.04,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  bookingIcon: {
    width: 50,
    height: 50,
    backgroundColor: '#EFF6FF',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },

  bookingEmoji: {
    fontSize: 23,
  },

  bookingContent: {
    flex: 1,
  },

  bookingTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#172554',
  },

  bookingDescription: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 5,
    lineHeight: 17,
  },

  bookingArrow: {
    fontSize: 28,
    color: '#94A3B8',
    marginLeft: 8,
  },
  preOrderCard: {
    borderRadius: 17,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
    marginTop: -18,
    borderWidth: 1,
  },
  preOrderCardActive: {
    backgroundColor: '#F0FDF4',
    borderColor: '#BBF7D0',
  },
  preOrderCardEmpty: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E8EDF5',
  },
  preOrderIcon: {
    width: 50,
    height: 50,
    backgroundColor: '#DCFCE7',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  preOrderEmoji: {
    fontSize: 23,
  },
  preOrderTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  preOrderTitleActive: {
    color: '#166534',
  },
  preOrderTitleEmpty: {
    color: '#172554',
  },
  preOrderDescription: {
    fontSize: 11,
    marginTop: 5,
    lineHeight: 17,
  },
  preOrderDescriptionActive: {
    color: '#15803D',
  },
  preOrderDescriptionEmpty: {
    color: '#64748B',
  },
  preOrderArrowActive: {
    color: '#16A34A',
  },
  preOrderArrowEmpty: {
    color: '#94A3B8',
  },

  // Quick Actions
  quickActions: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 30,
  },

  quickCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    padding: 15,
    borderWidth: 1,
    borderColor: '#E8EDF5',
  },

  quickIconBlue: {
    width: 43,
    height: 43,
    backgroundColor: '#EFF6FF',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 13,
  },

  quickIconOrange: {
    width: 43,
    height: 43,
    backgroundColor: '#FFF7ED',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 13,
  },

  quickEmoji: {
    fontSize: 21,
  },

  quickTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#172554',
  },

  quickDescription: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 5,
    lineHeight: 16,
  },

  // Dynamic Widgets
  widgetSection: {
    marginTop: 2,
  },

  widget: {
    marginBottom: 20,
  },
  activeEventBanner: {
    backgroundColor: '#DCFCE7',
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
  },
  activeEventTitle: {
    color: '#166534',
    fontSize: 14,
    fontWeight: '700',
  },
  activeEventSubtitle: {
    color: '#166534',
    marginTop: 4,
  },

  // Footer
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    marginTop: 10,
  },

  footerText: {
    fontSize: 11,
    color: '#94A3B8',
  },

  footerEmoji: {
    fontSize: 12,
    marginLeft: 5,
  },

  // Loading
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#F5F7FB',
  },

  loadingText: {
    marginTop: 14,
    color: '#64748B',
    fontSize: 14,
  },

  // Error
  errorIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FEE2E2',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },

  errorEmoji: {
    fontSize: 30,
    color: '#DC2626',
    fontWeight: '700',
  },

  errorTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#172554',
  },

  errorText: {
    fontSize: 13,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
  },

  retryButton: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 30,
    paddingVertical: 13,
    borderRadius: 12,
    marginTop: 20,
  },

  retryText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
});

export default styles;
