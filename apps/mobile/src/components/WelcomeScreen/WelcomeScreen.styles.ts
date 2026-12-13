import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#000000',
  },
  hero: {
    flex: 1.6,
    width: '100%',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 36,
    paddingTop: 16,
    paddingBottom: 28,
    backgroundColor: '#000000',
  },
  pattern: {
    opacity: 0.35,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 36,
    fontWeight: '800',
    lineHeight: 43,
  },
  description: {
    color: '#D0D0D0',
    fontSize: 18,
    lineHeight: 25,
    marginTop: 12,
  },
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F94F20',
    borderRadius: 18,
    height: 58,
    marginTop: 32,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
});

export default styles;
