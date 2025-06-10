import { StyleSheet } from 'react-native';
import { COLORS } from '../../utils/colors';

export const signupStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  contentContainer: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    minHeight: '100%',
  },
  headerContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 8,
  },
  subtitleText: {
    fontSize: 16,
    color: COLORS.gray,
    marginBottom: 32,
  },
  formContainer: {
    width: '100%',
  },
  error: {
    color: COLORS.danger,
    marginBottom: 16,
    textAlign: 'center',
  },
}); 