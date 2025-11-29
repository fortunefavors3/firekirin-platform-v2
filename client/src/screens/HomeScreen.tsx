import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Dimensions, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { fetchGames } from '../api/api';

const { width } = Dimensions.get('window');
const ITEM_WIDTH = Math.round(width * 0.72);
const SPACING = 16;

export default function HomeScreen({ navigation, route }) {
  const user = route.params?.user;
  const [games, setGames] = useState([]);

  useEffect(() => {
    fetchGames().then(g => setGames(g || []));
  }, []);

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.card} onPress={() => alert('Launch ' + item.name)}>
      <View style={styles.thumb}>
        <Text style={styles.gameIcon}>{item.icon}</Text>
      </View>
      <Text style={styles.gameTitle}>{item.name}</Text>
      <Text style={styles.gameSub}>{item.subtitle}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={{ flex:1, backgroundColor:'#05040b', paddingTop:40 }}>
      <View style={styles.header}>
        <Text style={styles.hTitle}>NEON ARCADE</Text>
        <Text style={styles.hUser}>{user?.username}</Text>
      </View>

      <FlatList
        data={games}
        keyExtractor={i => i.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        snapToInterval={ITEM_WIDTH + SPACING}
        decelerationRate="fast"
        contentContainerStyle={{ paddingHorizontal: SPACING }}
        renderItem={renderItem}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  header: { paddingHorizontal:20, flexDirection:'row', justifyContent:'space-between', alignItems:'center', marginBottom:20 },
  hTitle: { color:'#00ffd5', fontSize:20, fontWeight:'700' },
  hUser: { color:'#fff' },
  card: { width: ITEM_WIDTH, marginRight: SPACING, backgroundColor:'#0b0d14', borderRadius:16, padding:18 },
  thumb: { height:160, borderRadius:12, backgroundColor:'#071025', alignItems:'center', justifyContent:'center', marginBottom:12 },
  gameIcon: { fontSize:48 },
  gameTitle: { color:'#fff', fontSize:18, fontWeight:'700' },
  gameSub: { color:'#9be3d6', marginTop:6 }
});
