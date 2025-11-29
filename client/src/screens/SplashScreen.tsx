import React, { useEffect } from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function SplashScreen({ navigation }) {
  useEffect(() => {
    const t = setTimeout(() => navigation.replace('Login'), 1200);
    return () => clearTimeout(t);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>NEON ARCADE</Text>
      <Text style={styles.sub}>Welcome</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, alignItems:'center', justifyContent:'center', backgroundColor:'#05040b' },
  title: { fontSize:36, color:'#00ffd5', letterSpacing:2, fontWeight:'700' },
  sub: { marginTop:8, color:'#9be3d6' }
});
