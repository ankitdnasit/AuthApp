import React from 'react';
import {AuthProvider} from './src/context/AuthContext';
import AppNavigator from './src/navigation/AppNavigator';
import {SafeAreaView,useWindowDimensions} from 'react-native';

export default function App() {
  const {height} = useWindowDimensions();

  return (
    <AuthProvider>
      <SafeAreaView style={{flex: 1, height}}>
        <AppNavigator />
      </SafeAreaView>
    </AuthProvider>
  );
}
