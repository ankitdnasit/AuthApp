import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { COLORS } from '../utils/colors';

const Logo = ({ size = 80, showSubtext = true }) => {
  return (
    <View style={styles.logoContainer}>
      <View style={[styles.logoCircle, { width: size, height: size, borderRadius: size / 2 }]}>
        <Ionicons name="shield-checkmark" size={size * 0.5} color={COLORS.primary} />
      </View>
      <Text style={styles.logoText}>AuthApp</Text>
      {showSubtext && <Text style={styles.logoSubtext}>Secure Authentication</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logoCircle: {
    backgroundColor: COLORS.logoBackground,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: COLORS.primary,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  logoText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: 4,
  },
  logoSubtext: {
    fontSize: 14,
    color: COLORS.gray,
  },
});

export default Logo; 