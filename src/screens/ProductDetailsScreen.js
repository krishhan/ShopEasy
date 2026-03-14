import React, { useContext } from 'react';
import {
  View, Text, StyleSheet, Image, TouchableOpacity,
  ScrollView, StatusBar, Dimensions, Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppContext } from '../context/AppContext';

const { width } = Dimensions.get('window');

export default function ProductDetailsScreen({ route, navigation }) {
  const { product } = route.params;
  const { addToCart, toggleWishlist, isInWishlist, cart } = useContext(AppContext);
  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a2e" />
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.topTitle} numberOfLines={1}>{product.title}</Text>
        <TouchableOpacity style={styles.cartIcon} onPress={() => navigation.navigate('CartTab')}>
          <Ionicons name="cart-outline" size={24} color="#fff" />
          {cartCount > 0 && <View style={styles.badge}><Text style={styles.badgeText}>{cartCount}</Text></View>}
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={{ position: 'relative' }}>
          <Image source={{ uri: product.image }} style={styles.image} />
          <TouchableOpacity style={styles.wishlistBadge} onPress={() => toggleWishlist(product)}>
            <Ionicons name={isInWishlist(product.id) ? 'heart' : 'heart-outline'} size={26} color={isInWishlist(product.id) ? '#FF6B6B' : '#888'} />
          </TouchableOpacity>
        </View>

        <View style={styles.infoBox}>
          <View style={styles.tagRow}>
            <View style={styles.categoryTag}><Text style={styles.categoryTagText}>{product.category}</Text></View>
            <View style={styles.ratingTag}>
              <Ionicons name="star" size={14} color="#FFD700" />
              <Text style={styles.ratingText}> 4.5 (128 reviews)</Text>
            </View>
          </View>

          <Text style={styles.title}>{product.title}</Text>
          <Text style={styles.price}>${product.price.toFixed(2)}</Text>

          <View style={styles.metaRow}>
            {[
              { icon: 'rocket-outline', label: 'Free Delivery', color: '#4ECDC4' },
              { icon: 'refresh-outline', label: 'Easy Return', color: '#4a56e2' },
              { icon: 'shield-checkmark-outline', label: 'Warranty', color: '#FF6B6B' },
            ].map((m) => (
              <View key={m.label} style={styles.metaItem}>
                <Ionicons name={m.icon} size={22} color={m.color} />
                <Text style={styles.metaText}>{m.label}</Text>
              </View>
            ))}
          </View>

          <View style={styles.divider} />
          <Text style={styles.descHeading}>About this item</Text>
          <Text style={styles.description}>{product.description}</Text>
          <View style={{ height: 30 }} />
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.wishBtn} onPress={() => toggleWishlist(product)}>
          <Ionicons name={isInWishlist(product.id) ? 'heart' : 'heart-outline'} size={24} color={isInWishlist(product.id) ? '#FF6B6B' : '#1a1a2e'} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.addCartBtn} onPress={() => { addToCart(product); Alert.alert('Added! 🛒', `${product.title} added to cart.`); }}>
          <Ionicons name="cart-outline" size={22} color="#fff" />
          <Text style={styles.addCartText}>Add to Cart</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.buyBtn} onPress={() => Alert.alert('Buy Now', 'Checkout coming soon!')}>
          <Text style={styles.buyText}>Buy Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#f5f5f5' },
  topBar: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#1a1a2e',
    paddingTop: 48, paddingBottom: 14, paddingHorizontal: 16,
  },
  backBtn: { padding: 4 },
  topTitle: { flex: 1, color: '#fff', fontSize: 16, fontWeight: '700', marginLeft: 8 },
  cartIcon: { position: 'relative', padding: 4 },
  badge: {
    position: 'absolute', top: 0, right: 0, backgroundColor: '#FF6B6B',
    borderRadius: 8, width: 16, height: 16, alignItems: 'center', justifyContent: 'center',
  },
  badgeText: { color: '#fff', fontSize: 10, fontWeight: '700' },
  image: { width, height: 320, resizeMode: 'cover' },
  wishlistBadge: { position: 'absolute', bottom: 16, right: 16, backgroundColor: '#fff', borderRadius: 24, padding: 10, elevation: 4 },
  infoBox: { backgroundColor: '#fff', marginTop: 8, paddingHorizontal: 20, paddingTop: 20 },
  tagRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  categoryTag: { backgroundColor: '#eef2ff', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },
  categoryTagText: { color: '#4a56e2', fontWeight: '600', fontSize: 12 },
  ratingTag: { flexDirection: 'row', alignItems: 'center' },
  ratingText: { color: '#888', fontSize: 13 },
  title: { fontSize: 22, fontWeight: '800', color: '#1a1a2e', lineHeight: 28 },
  price: { fontSize: 26, fontWeight: '900', color: '#FF6B6B', marginTop: 8 },
  metaRow: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 20, marginBottom: 10 },
  metaItem: { alignItems: 'center', gap: 4 },
  metaText: { fontSize: 12, color: '#555' },
  divider: { height: 1, backgroundColor: '#f0f0f0', marginVertical: 16 },
  descHeading: { fontSize: 16, fontWeight: '700', color: '#1a1a2e', marginBottom: 8 },
  description: { fontSize: 15, color: '#555', lineHeight: 24 },
  footer: { flexDirection: 'row', alignItems: 'center', padding: 12, backgroundColor: '#fff', borderTopWidth: 1, borderColor: '#eee', gap: 10 },
  wishBtn: { width: 48, height: 48, borderRadius: 12, borderWidth: 1.5, borderColor: '#ddd', alignItems: 'center', justifyContent: 'center' },
  addCartBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#1a1a2e', borderRadius: 12, paddingVertical: 14, gap: 8 },
  addCartText: { color: '#fff', fontSize: 15, fontWeight: '700' },
  buyBtn: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FF6B6B', borderRadius: 12, paddingVertical: 14 },
  buyText: { color: '#fff', fontSize: 15, fontWeight: '700' },
});
