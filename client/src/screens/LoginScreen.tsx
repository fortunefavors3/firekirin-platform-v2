import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView } from 'react-native';
import { login } from '../api/api';

export default function LoginScreen({ navigation }) {
  const [username, setUsername] = useState('');

  const go = async () => {
    if (!username) return alert('Choose a username');
    try {
      const data = await login(username);
      if (data?.ok) {
        navigation.replace('Home', { user: data.user });
      } else {
        alert('Login failed');
      }
    } catch (e) {
      alert('Server unreachable. Make sure the server is running.');
    }
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior="padding">
      <Text style={styles.title}>Sign In</Text>
      <TextInput value={username} onChangeText={setUsername} placeholder="Username" placeholderTextColor="#888"
        style={styles.input} />
      <TouchableOpacity style={styles.button} onPress={go}>
        <Text style={styles.buttonText}>Enter Arcade</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, padding:20, justifyContent:'center', backgroundColor:'#05040b' },
  title: { color:'#00ffd5', fontSize:28, marginBottom:20, fontWeight:'700' },
  input: { backgroundColor:'#0f1117', color:'#fff', padding:12, borderRadius:8, marginBottom:12 },
  button: { backgroundColor:'#ff5f91', padding:12, borderRadius:8, alignItems:'center' },
  buttonText: { color:'#fff', fontWeight:'700' }
});
