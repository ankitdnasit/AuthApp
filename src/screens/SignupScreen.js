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
import { signupStyles as styles } from './styles/signup.styles';

export default function SignupScreen({ navigation }) {
  const { signup } = useContext(AuthContext);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [secureText, setSecureText] = useState(true);
  const [error, setError] = useState('');

  const handleSignup = async () => {
    if (!name || !email || !password) {
      setError(STRINGS.signup.fillFields);
      return;
    }
    if (password.length < 6) {
      setError(STRINGS.signup.passwordLength);
      return;
    }
    const res = await signup(name, email, password);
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
              <Text style={styles.welcomeText}>{STRINGS.signup.title}</Text>
              <Text style={styles.subtitleText}>{STRINGS.signup.subtitle}</Text>
            </View>

            <View style={styles.formContainer}>
              <InputField
                placeholder={STRINGS.signup.namePlaceholder}
                value={name}
                onChangeText={setName}
                icon="person-outline"
              />

              <InputField
                placeholder={STRINGS.signup.emailPlaceholder}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                icon="mail-outline"
                autoCapitalize="none"
              />

              <InputField
                placeholder={STRINGS.signup.passwordPlaceholder}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={secureText}
                icon="lock-closed-outline"
                rightIcon={secureText ? 'eye-off' : 'eye'}
                onRightIconPress={() => setSecureText(!secureText)}
              />

              {error ? <Text style={styles.error}>{error}</Text> : null}

              <Button
                title={STRINGS.signup.signupButton}
                onPress={handleSignup}
              />

              <Link
                text={STRINGS.signup.haveAccount}
                boldText={STRINGS.signup.loginLink}
                onPress={() => navigation.navigate('Login')}
              />
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
} 