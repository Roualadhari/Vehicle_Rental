import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, Image, KeyboardAvoidingView, Platform } from 'react-native';

export default function LoginScreen({ navigation }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (username === 'admin' && password === '1234') {
      navigation.replace('Home');
    } else {
      Alert.alert("Access Denied", "Try admin / 1234");
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <View style={styles.logoContainer}>
        <Image 
          source={{ uri: 'https://cdn-icons-png.flaticon.com/512/3202/3202926.png' }} 
          style={styles.logo} 
        />
        <Text style={styles.appName}>DriveNow</Text>
        <Text style={styles.tagline}>Premium Rental Service</Text>
      </View>

      <View style={styles.formContainer}>
        <Text style={styles.label}>Username</Text>
        <TextInput 
          style={styles.input} 
          placeholder="Enter your username" 
          placeholderTextColor="#aaa"
          value={username} 
          onChangeText={setUsername} 
        />

        <Text style={styles.label}>Password</Text>
        <TextInput 
          style={styles.input} 
          placeholder="••••••" 
          placeholderTextColor="#aaa"
          secureTextEntry 
          value={password} 
          onChangeText={setPassword} 
        />

        <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
          <Text style={styles.loginButtonText}>LOGIN</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#2c3e50', justifyContent: 'center' },
  logoContainer: { alignItems: 'center', marginBottom: 40 },
  logo: { width: 100, height: 100, marginBottom: 10 },
  appName: { fontSize: 32, fontWeight: 'bold', color: '#fff', letterSpacing: 2 },
  tagline: { fontSize: 14, color: '#bdc3c7', marginTop: 5 },
  formContainer: { paddingHorizontal: 30 },
  label: { color: '#ecf0f1', marginBottom: 8, fontWeight: '600' },
  input: { 
    backgroundColor: 'rgba(255, 255, 255, 0.1)', 
    color: '#fff', 
    padding: 15, 
    borderRadius: 30, 
    marginBottom: 20, 
    borderWidth: 1, 
    borderColor: 'rgba(255,255,255,0.2)' 
  },
  loginButton: { 
    backgroundColor: '#e74c3c', 
    padding: 15, 
    borderRadius: 30, 
    alignItems: 'center', 
    marginTop: 10,
    elevation: 5 // Android Shadow
  },
  loginButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});