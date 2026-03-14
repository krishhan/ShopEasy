import React, { useContext } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppContext } from '../context/AppContext';

export default function CartScreen({ navigation }) {
  const { cart, removeFromCart, getCartTotal, addToCart, decreaseCartQuantity } = useContext(AppContext);

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a2e" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Cart</Text>
        {cart.length > 0 && <Text style={styles.headerCount}>{cart.length} items</Text>}
      </View>

      {cart.length === 0 ? (
        <View style={styles.emptyContent}>
          <Ionicons name="cart-outline" size={80} color="#ddd" />
          <Text style={styles.emptyTitle}>Your cart is empty</Text>
          <Text style={styles.emptySub}>Add some products to get started!</Text>
          <TouchableOpacity style={styles.shopBtn} onPress={() => navigation.navigate('HomeTab')}>
            <Text style={styles.shopBtnText}>Browse Products</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <FlatList
            data={cart}
            keyExtractor={(i) => i.id}
            contentContainerStyle={styles.list}
            renderItem={({ item }) => (
              <View style={styles.cartItem}>
                <Image source={{ uri: item.image }} style={styles.image} />
                <View style={styles.details}>
                  <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
                  <Text style={styles.cat}>{item.category}</Text>
                  <Text style={styles.price}>${item.price.toFixed(2)}</Text>
                  <View style={styles.qtyRow}>
                    <TouchableOpacity style={styles.qtyBtn} onPress={() => decreaseCartQuantity(item.id)}>
                      <Ionicons name="remove" size={16} color="#1a1a2e" />
                    </TouchableOpacity>
                    <Text style={styles.qtyValue}>{item.quantity}</Text>
                    <TouchableOpacity style={styles.qtyBtn} onPress={() => addToCart(item)}>
                      <Ionicons name="add" size={16} color="#1a1a2e" />
                    </TouchableOpacity>
                  </View>
                </View>
                <View style={styles.rightCol}>
                  <TouchableOpacity onPress={() => removeFromCart(item.id)}>
                    <Ionicons name="trash-outline" size={20} color="#FF6B6B" />
                  </TouchableOpacity>
                  <Text style={styles.itemTotal}>${(item.price * item.quantity).toFixed(2)}</Text>
                </View>
              </View>
            )}
          />
          <View style={styles.summary}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Subtotal</Text>
              <Text style={styles.summaryVal}>${getCartTotal().toFixed(2)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Shipping</Text>
              <Text style={[styles.summaryVal, { color: '#4ECDC4' }]}>FREE</Text>
            </View>
            <View style={[styles.summaryRow, styles.totalRow]}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalVal}>${getCartTotal().toFixed(2)}</Text>
            </View>
            <TouchableOpacity style={styles.checkoutBtn} onPress={() => alert('Checkout coming soon!')}>
              <Text style={styles.checkoutText}>Proceed to Checkout</Text>
              <Ionicons name="arrow-forward" size={20} color="#fff" />
            </TouchableOpacity>
          </View>
        </>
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
  list: { padding: 16, gap: 12 },
  cartItem: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 14, padding: 12, elevation: 2 },
  image: { width: 90, height: 90, borderRadius: 10, resizeMode: 'cover' },
  details: { flex: 1, marginLeft: 12 },
  title: { fontSize: 14, fontWeight: '700', color: '#1a1a2e' },
  cat: { fontSize: 12, color: '#aaa', marginTop: 2 },
  price: { fontSize: 16, color: '#FF6B6B', fontWeight: '800', marginTop: 4 },
  qtyRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8, gap: 8 },
  qtyBtn: { width: 28, height: 28, borderRadius: 8, backgroundColor: '#f0f0f0', alignItems: 'center', justifyContent: 'center' },
  qtyValue: { fontSize: 16, fontWeight: '700', color: '#1a1a2e', minWidth: 20, textAlign: 'center' },
  rightCol: { alignItems: 'flex-end', justifyContent: 'space-between', paddingLeft: 8 },
  itemTotal: { fontSize: 15, fontWeight: '800', color: '#1a1a2e' },
  summary: { backgroundColor: '#fff', padding: 20, borderTopLeftRadius: 20, borderTopRightRadius: 20, elevation: 8 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  summaryLabel: { fontSize: 15, color: '#888' },
  summaryVal: { fontSize: 15, color: '#333', fontWeight: '600' },
  totalRow: { borderTopWidth: 1, borderColor: '#eee', paddingTop: 10, marginTop: 4 },
  totalLabel: { fontSize: 18, fontWeight: '700', color: '#1a1a2e' },
  totalVal: { fontSize: 20, fontWeight: '900', color: '#FF6B6B' },
  checkoutBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#1a1a2e', borderRadius: 14, paddingVertical: 16, marginTop: 16, gap: 8 },
  checkoutText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});
