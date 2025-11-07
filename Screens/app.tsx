import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Dimensions,
  Animated
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const { width } = Dimensions.get('window');

// Colors
const colors = {
  primary: '#FF6B35',
  primaryLight: '#FF8C66',
  secondary: '#2EC4B6',
  background: '#FFFFFF',
  surface: '#F8F9FA',
  text: '#2D2D2D',
  textLight: '#6C757D',
  error: '#DC3545',
  success: '#28A745',
  border: '#DEE2E6',
  white: '#FFFFFF',
};

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContainer: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  header: {
    fontSize: 32,
    fontWeight: 'bold',
    color: colors.primary,
    textAlign: 'center',
    marginVertical: 20,
    marginTop: 50,
  },
  subHeader: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.text,
    marginVertical: 10,
    marginHorizontal: 16,
  },
  input: {
    borderWidth: 2,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    backgroundColor: colors.white,
    marginVertical: 8,
  },
  inputFocused: {
    borderColor: colors.primary,
    backgroundColor: colors.white,
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginVertical: 8,
    marginHorizontal: 16,
  },
  buttonSecondary: {
    backgroundColor: colors.secondary,
  },
  buttonText: {
    color: colors.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
  buttonDisabled: {
    backgroundColor: colors.border,
  },
  courseContainer: {
    marginVertical: 8,
  },
  courseOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginHorizontal: 16,
  },
  courseOption: {
    width: (width - 48) / 2,
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 16,
    marginVertical: 6,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.border,
  },
  courseOptionSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primaryLight + '20',
  },
  courseIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  courseText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    textAlign: 'center',
  },
  menuItem: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 20,
    marginVertical: 8,
    marginHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
    borderLeftWidth: 4,
  },
  menuItemStarter: { borderLeftColor: '#FF6B35' },
  menuItemMain: { borderLeftColor: '#2EC4B6' },
  menuItemDessert: { borderLeftColor: '#FFD166' },
  menuItemDrink: { borderLeftColor: '#118AB2' },
  menuItemName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 8,
  },
  menuItemDescription: {
    fontSize: 16,
    color: colors.textLight,
    marginBottom: 8,
    lineHeight: 22,
  },
  menuItemDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  menuItemCourse: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textLight,
    backgroundColor: colors.surface,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  menuItemPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.primary,
  },
  counterContainer: {
    backgroundColor: colors.primary,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
    alignSelf: 'center',
    marginVertical: 10,
  },
  counterText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
    marginHorizontal: 16,
  },
  emptyStateText: {
    fontSize: 18,
    color: colors.textLight,
    textAlign: 'center',
    marginTop: 16,
  },
});

// Course data
const COURSES = [
  { label: 'Starters', value: 'starter', icon: '🍅' },
  { label: 'Main Courses', value: 'main', icon: '🍖' },
  { label: 'Desserts', value: 'dessert', icon: '🍰' },
  { label: 'Drinks', value: 'drink', icon: '🍹' },
];

// Menu Item Component
const MenuItem = ({ item, index }: { item: any; index: number }) => {
  const fadeAnim = new Animated.Value(0);
  const scaleAnim = new Animated.Value(0.8);

  React.useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        delay: index * 100,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        delay: index * 100,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const getCourseStyle = (course: string) => {
    switch (course) {
      case 'starter': return styles.menuItemStarter;
      case 'main': return styles.menuItemMain;
      case 'dessert': return styles.menuItemDessert;
      case 'drink': return styles.menuItemDrink;
      default: return styles.menuItemStarter;
    }
  };

  const getCourseLabel = (course: string): string => {
    switch (course) {
      case 'starter': return 'Starter';
      case 'main': return 'Main Course';
      case 'dessert': return 'Dessert';
      case 'drink': return 'Drink';
      default: return 'Unknown';
    }
  };

  return (
    <Animated.View
      style={
        styles.menuItem,
        getCourseStyle(item.course),
        {
          opacity: fadeAnim,
          transform:
        )
        }