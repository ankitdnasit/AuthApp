import React, { useState, useContext } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ScrollView
} from 'react-native';
import { AuthContext } from '../context/AuthContext';
import { STRINGS } from '../utils/strings';
import InputField from '../components/InputField';
import Button from '../components/Button';
import Logo from '../components/Logo';
import Link from '../components/Link';
import { loginStyles as styles } from './styles/login.styles';

export default function LoginScreen({ navigation }) {
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [secureText, setSecureText] = useState(true);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    if (!email || !password) {
      setError(STRINGS.login.fillFields);
      return;
    }
    const res = await login(email, password);
    if (!res.success) setError(res.error);
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardView}
      >
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.contentContainer}>
            <Logo />

            <View style={styles.headerContainer}>
              <Text style={styles.welcomeText}>{STRINGS.login.welcome}</Text>
              <Text style={styles.subtitleText}>{STRINGS.login.subtitle}</Text>
            </View>

            <View style={styles.formContainer}>
              <InputField
                placeholder={STRINGS.login.emailPlaceholder}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                icon="mail-outline"
                autoCapitalize="none"
              />

              <InputField
                placeholder={STRINGS.login.passwordPlaceholder}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={secureText}
                icon="lock-closed-outline"
                rightIcon={secureText ? 'eye-off' : 'eye'}
                onRightIconPress={() => setSecureText(!secureText)}
              />

              {error ? <Text style={styles.error}>{error}</Text> : null}

              <Button
                title={STRINGS.login.loginButton}
                onPress={handleLogin}
              />

              <Link
                text={STRINGS.login.noAccount}
                boldText={STRINGS.login.signupLink}
                onPress={() => navigation.navigate('Signup')}
              />
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
} 