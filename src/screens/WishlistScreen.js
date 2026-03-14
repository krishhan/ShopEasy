import React, { useContext } from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppContext } from '../context/AppContext';

export default function WishlistScreen({ navigation }) {
  const { wishlist, toggleWishlist, addToCart } = useContext(AppContext);

  const handleMoveToCart = (item) => { addToCart(item); toggleWishlist(item); };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a2e" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Wishlist</Text>
        {wishlist.length > 0 && <Text style={styles.headerCount}>{wishlist.length} saved</Text>}
      </View>

      {wishlist.length === 0 ? (
        <View style={styles.emptyContent}>
          <Ionicons name="heart-outline" size={80} color="#ddd" />
          <Text style={styles.emptyTitle}>Nothing saved yet</Text>
          <Text style={styles.emptySub}>Tap the ♥ on any product to save it here.</Text>
          <TouchableOpacity style={styles.shopBtn} onPress={() => navigation.navigate('HomeTab')}>
            <Text style={styles.shopBtnText}>Explore Products</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={wishlist}
          keyExtractor={(i) => i.id}
          numColumns={2}
          contentContainerStyle={styles.grid}
          columnWrapperStyle={{ gap: 14 }}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <TouchableOpacity onPress={() => navigation.navigate('HomeTab', { screen: 'ProductDetails', params: { product: item } })}>
                <Image source={{ uri: item.image }} style={styles.image} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.heartBtn} onPress={() => toggleWishlist(item)}>
                <Ionicons name="heart" size={18} color="#FF6B6B" />
              </TouchableOpacity>
              <View style={styles.cardBody}>
                <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
                <Text style={styles.category}>{item.category}</Text>
                <Text style={styles.price}>${item.price.toFixed(2)}</Text>
                <TouchableOpacity style={styles.cartBtn} onPress={() => handleMoveToCart(item)}>
                  <Ionicons name="cart-outline" size={16} color="#fff" />
                  <Text style={styles.cartBtnText}>Add to Cart</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#1a1a2e', paddingTop: 48, paddingBottom: 16, paddingHorizontal: 20 },
  headerTitle: { color: '#fff', fontSize: 20, fontWeight: '700' },
  headerCount: { color: '#aab4d4', fontSize: 14 },
  emptyContent: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 30 },
  emptyTitle: { fontSize: 22, fontWeight: '700', color: '#1a1a2e', marginTop: 16 },
  emptySub: { fontSize: 15, color: '#aaa', marginTop: 8, textAlign: 'center' },
  shopBtn: { marginTop: 24, backgroundColor: '#FF6B6B', borderRadius: 12, paddingHorizontal: 30, paddingVertical: 14 },
  shopBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  grid: { padding: 14, gap: 14 },
  card: { flex: 1, backgroundColor: '#fff', borderRadius: 14, overflow: 'hidden', elevation: 3 },
  image: { width: '100%', height: 140, resizeMode: 'cover' },
  heartBtn: { position: 'absolute', top: 8, right: 8, backgroundColor: '#fff', borderRadius: 16, padding: 6, elevation: 3 },
  cardBody: { padding: 10 },
  title: { fontSize: 13, fontWeight: '700', color: '#1a1a2e' },
  category: { fontSize: 11, color: '#aaa', marginTop: 2 },
  price: { fontSize: 15, fontWeight: '800', color: '#FF6B6B', marginTop: 4 },
  cartBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#1a1a2e', borderRadius: 8, paddingVertical: 8, marginTop: 8, gap: 6 },
  cartBtnText: { color: '#fff', fontSize: 12, fontWeight: '700' },
});
