import React, { useContext, useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  Image, ScrollView, TextInput, StatusBar, Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppContext } from '../context/AppContext';
import { products } from '../data/mockData';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2;

const CATEGORIES = ['All', 'Electronics', 'Footwear', 'Accessories', 'Home Appliances'];
const BANNERS = [
  { id: '1', label: 'Summer Sale', subtitle: 'Up to 50% off', bg: '#FF6B6B', emoji: '☀️' },
  { id: '2', label: 'New Arrivals', subtitle: 'Shop the latest', bg: '#4ECDC4', emoji: '🆕' },
  { id: '3', label: 'Free Shipping', subtitle: 'On orders over $50', bg: '#45B7D1', emoji: '🚚' },
];

export default function HomeScreen({ navigation }) {
  const { toggleWishlist, isInWishlist, cart } = useContext(AppContext);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeBanner, setActiveBanner] = useState(0);

  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);

  const filtered = products.filter((p) => {
    const matchCat = selectedCategory === 'All' || p.category === selectedCategory;
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a2e" />
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hello, Shopper 👋</Text>
          <Text style={styles.subGreeting}>Find what you love</Text>
        </View>
        <TouchableOpacity style={styles.cartIcon} onPress={() => navigation.navigate('CartTab')}>
          <Ionicons name="cart-outline" size={26} color="#fff" />
          {cartCount > 0 && (
            <View style={styles.badge}><Text style={styles.badgeText}>{cartCount}</Text></View>
          )}
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Search */}
        <View style={styles.searchBar}>
          <Ionicons name="search-outline" size={20} color="#aaa" />
          <TextInput placeholder="Search products..." style={styles.searchInput} value={search} onChangeText={setSearch} />
        </View>

        {/* Banners */}
        <ScrollView
          horizontal pagingEnabled showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={(e) => setActiveBanner(Math.round(e.nativeEvent.contentOffset.x / (width - 32)))}
        >
          {BANNERS.map((b) => (
            <View key={b.id} style={[styles.banner, { backgroundColor: b.bg }]}>
              <View style={styles.bannerText}>
                <Text style={styles.bannerLabel}>{b.label}</Text>
                <Text style={styles.bannerSub}>{b.subtitle}</Text>
                <TouchableOpacity style={styles.shopNowBtn}>
                  <Text style={styles.shopNowText}>Shop Now →</Text>
                </TouchableOpacity>
              </View>
              <Text style={styles.bannerEmoji}>{b.emoji}</Text>
            </View>
          ))}
        </ScrollView>
        <View style={styles.dotsRow}>
          {BANNERS.map((_, i) => <View key={i} style={[styles.dot, activeBanner === i && styles.dotActive]} />)}
        </View>

        {/* Categories */}
        <Text style={styles.sectionTitle}>Categories</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catScroll}>
          {CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[styles.catChip, selectedCategory === cat && styles.catChipActive]}
              onPress={() => setSelectedCategory(cat)}
            >
              <Text style={[styles.catText, selectedCategory === cat && styles.catTextActive]}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Products Grid */}
        <Text style={styles.sectionTitle}>{selectedCategory === 'All' ? 'All Products' : selectedCategory}</Text>
        {filtered.length === 0 ? (
          <Text style={styles.noResults}>No products found.</Text>
        ) : (
          <View style={styles.grid}>
            {filtered.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.productCard}
                onPress={() => navigation.navigate('ProductDetails', { product: item })}
                activeOpacity={0.85}
              >
                <View style={{ position: 'relative' }}>
                  <Image source={{ uri: item.image }} style={styles.productImage} />
                  <TouchableOpacity style={styles.heartBtn} onPress={() => toggleWishlist(item)}>
                    <Ionicons name={isInWishlist(item.id) ? 'heart' : 'heart-outline'} size={20} color={isInWishlist(item.id) ? '#FF6B6B' : '#aaa'} />
                  </TouchableOpacity>
                </View>
                <View style={styles.cardInfo}>
                  <Text style={styles.productTitle} numberOfLines={1}>{item.title}</Text>
                  <Text style={styles.productCategory}>{item.category}</Text>
                  <View style={styles.priceRow}>
                    <Text style={styles.productPrice}>${item.price.toFixed(2)}</Text>
                    <View style={styles.stars}>
                      <Ionicons name="star" size={12} color="#FFD700" />
                      <Text style={styles.starsText}>4.5</Text>
                    </View>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}
        <View style={{ height: 20 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#f5f5f5' },
  header: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: '#1a1a2e', paddingTop: 48, paddingBottom: 16, paddingHorizontal: 16,
  },
  greeting: { color: '#fff', fontSize: 20, fontWeight: '700' },
  subGreeting: { color: '#aab4d4', fontSize: 13, marginTop: 2 },
  cartIcon: { position: 'relative', padding: 8 },
  badge: {
    position: 'absolute', top: 4, right: 4, backgroundColor: '#FF6B6B',
    borderRadius: 8, width: 16, height: 16, alignItems: 'center', justifyContent: 'center',
  },
  badgeText: { color: '#fff', fontSize: 10, fontWeight: '700' },
  searchBar: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff',
    margin: 16, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 10,
    elevation: 2, shadowColor: '#000', shadowOpacity: 0.06, shadowRadius: 4,
  },
  searchInput: { flex: 1, marginLeft: 8, fontSize: 15, color: '#333' },
  banner: {
    width: width - 32, marginHorizontal: 16, borderRadius: 16, padding: 24,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
  },
  bannerText: { flex: 1 },
  bannerLabel: { color: '#fff', fontSize: 22, fontWeight: '800' },
  bannerSub: { color: 'rgba(255,255,255,0.85)', fontSize: 14, marginTop: 4 },
  shopNowBtn: {
    marginTop: 12, backgroundColor: 'rgba(255,255,255,0.25)', borderRadius: 20,
    paddingHorizontal: 16, paddingVertical: 6, alignSelf: 'flex-start',
  },
  shopNowText: { color: '#fff', fontWeight: '700', fontSize: 13 },
  bannerEmoji: { fontSize: 60 },
  dotsRow: { flexDirection: 'row', justifyContent: 'center', marginVertical: 8 },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#ccc', marginHorizontal: 3 },
  dotActive: { backgroundColor: '#1a1a2e', width: 18 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#1a1a2e', marginHorizontal: 16, marginTop: 16, marginBottom: 8 },
  catScroll: { paddingLeft: 16, marginBottom: 4 },
  catChip: {
    paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20,
    backgroundColor: '#fff', marginRight: 10, borderWidth: 1, borderColor: '#e0e0e0',
  },
  catChipActive: { backgroundColor: '#1a1a2e', borderColor: '#1a1a2e' },
  catText: { color: '#555', fontWeight: '600', fontSize: 13 },
  catTextActive: { color: '#fff' },
  noResults: { textAlign: 'center', color: '#aaa', marginTop: 30, fontSize: 16 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 16, gap: 16 },
  productCard: {
    width: CARD_WIDTH, backgroundColor: '#fff', borderRadius: 14, overflow: 'hidden',
    elevation: 3, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 6, shadowOffset: { width: 0, height: 2 },
  },
  productImage: { width: '100%', height: 150, resizeMode: 'cover' },
  heartBtn: {
    position: 'absolute', top: 8, right: 8, backgroundColor: '#fff',
    borderRadius: 20, padding: 6, elevation: 2,
  },
  cardInfo: { padding: 10 },
  productTitle: { fontSize: 14, fontWeight: '700', color: '#222' },
  productCategory: { fontSize: 11, color: '#999', marginTop: 2 },
  priceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 6 },
  productPrice: { fontSize: 16, fontWeight: '800', color: '#FF6B6B' },
  stars: { flexDirection: 'row', alignItems: 'center' },
  starsText: { fontSize: 11, color: '#999', marginLeft: 2 },
});
