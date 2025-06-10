import React, {createContext, useState, useEffect} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const AuthContext = createContext();

export const AuthProvider = ({children}) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const userData = await AsyncStorage.getItem('user');
        if (userData) {
          setUser(JSON.parse(userData));
        }
      } catch (e) {
        console.log(e);
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, []);

  const login = async (email, password) => {
    try {
      const saved = await AsyncStorage.getItem('registeredUser');
      const registeredUser = JSON.parse(saved);

      if (
        registeredUser &&
        registeredUser.email === email &&
        registeredUser.password === password
      ) {
        // Credentials match – login
        await AsyncStorage.setItem('user', JSON.stringify(registeredUser));
        setUser(registeredUser);
        return {success: true};
      } else {
        return {success: false, error: 'Invalid email or password'};
      }
    } catch (error) {
      return {success: false, error: 'Login failed'};
    }
  };

  const signup = async (name, email, password) => {
    try {
      const userData = {name, email, password};

      // Save user to AsyncStorage
      await AsyncStorage.setItem('registeredUser', JSON.stringify(userData));

      // Log them in immediately
      await AsyncStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);

      return {success: true};
    } catch (error) {
      return {success: false, error: 'Signup failed'};
    }
  };

  const logout = async () => {
    await AsyncStorage.removeItem('user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{user, login, signup, logout, loading}}>
      {children}
    </AuthContext.Provider>
  );
};
