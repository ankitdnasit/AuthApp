import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { COLORS } from '../utils/colors';

const Link = ({ text, boldText, onPress, style, textStyle }) => {
  return (
    <TouchableOpacity style={[styles.link, style]} onPress={onPress}>
      <Text style={[styles.linkText, textStyle]}>
        {text} <Text style={styles.linkTextBold}>{boldText}</Text>
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  link: {
    marginTop: 20,
    alignItems: 'center',
  },
  linkText: {
    color: COLORS.textLight,
    fontSize: 14,
  },
  linkTextBold: {
    color: COLORS.primary,
    fontWeight: '600',
  },
});

export default Link; 