import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const ORDERS = [
  { id: '#ORD-7821', date: 'Mar 10, 2026', total: '$129.98', status: 'Delivered' },
  { id: '#ORD-7654', date: 'Feb 25, 2026', total: '$49.99', status: 'In Transit' },
  { id: '#ORD-7501', date: 'Feb 10, 2026', total: '$89.99', status: 'Delivered' },
];

const MENU = [
  { icon: 'person-outline', label: 'Edit Profile', color: '#4a56e2' },
  { icon: 'location-outline', label: 'Shipping Addresses', color: '#4ECDC4' },
  { icon: 'card-outline', label: 'Payment Methods', color: '#FF6B6B' },
  { icon: 'notifications-outline', label: 'Notifications', color: '#f0a500' },
  { icon: 'settings-outline', label: 'Settings', color: '#888' },
  { icon: 'help-circle-outline', label: 'Help & Support', color: '#4a56e2' },
];

export default function ProfileScreen() {
  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a2e" />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <View style={styles.avatarWrap}>
            <Image source={{ uri: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=300&q=80' }} style={styles.avatar} />
            <TouchableOpacity style={styles.editAvatar}><Ionicons name="camera" size={14} color="#fff" /></TouchableOpacity>
          </View>
          <Text style={styles.name}>John Doe</Text>
          <Text style={styles.email}>john.doe@example.com</Text>
          <Text style={styles.memberSince}>Member since January 2025</Text>
        </View>

        <View style={styles.statsRow}>
          {[{ label: 'Orders', value: '12' }, { label: 'Wishlist', value: '8' }, { label: 'Reviews', value: '5' }].map((s) => (
            <View key={s.label} style={styles.statItem}>
              <Text style={styles.statValue}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Recent Orders</Text>
        <View style={styles.card}>
          {ORDERS.map((o, idx) => (
            <View key={o.id}>
              <View style={styles.orderRow}>
                <View>
                  <Text style={styles.orderId}>{o.id}</Text>
                  <Text style={styles.orderDate}>{o.date}</Text>
                </View>
                <View style={styles.orderRight}>
                  <Text style={styles.orderTotal}>{o.total}</Text>
                  <View style={[styles.statusTag, o.status === 'Delivered' ? styles.statusDelivered : styles.statusTransit]}>
                    <Text style={[styles.statusText, { color: o.status === 'Delivered' ? '#27ae60' : '#f0a500' }]}>{o.status}</Text>
                  </View>
                </View>
              </View>
              {idx < ORDERS.length - 1 && <View style={styles.divider} />}
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Account</Text>
        <View style={styles.card}>
          {MENU.map((m, idx) => (
            <View key={m.label}>
              <TouchableOpacity style={styles.menuRow}>
                <View style={[styles.menuIcon, { backgroundColor: m.color + '20' }]}>
                  <Ionicons name={m.icon} size={20} color={m.color} />
                </View>
                <Text style={styles.menuLabel}>{m.label}</Text>
                <Ionicons name="chevron-forward" size={18} color="#ccc" />
              </TouchableOpacity>
              {idx < MENU.length - 1 && <View style={styles.divider} />}
            </View>
          ))}
        </View>

        <TouchableOpacity style={styles.logoutBtn}>
          <Ionicons name="log-out-outline" size={22} color="#FF6B6B" />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>
        <View style={{ height: 30 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#f5f5f5' },
  hero: { backgroundColor: '#1a1a2e', alignItems: 'center', paddingTop: 60, paddingBottom: 30 },
  avatarWrap: { position: 'relative' },
  avatar: { width: 100, height: 100, borderRadius: 50, borderWidth: 3, borderColor: '#FF6B6B' },
  editAvatar: { position: 'absolute', bottom: 0, right: 0, backgroundColor: '#FF6B6B', borderRadius: 12, padding: 5 },
  name: { color: '#fff', fontSize: 22, fontWeight: '800', marginTop: 12 },
  email: { color: '#aab4d4', fontSize: 14, marginTop: 4 },
  memberSince: { color: '#555e8a', fontSize: 12, marginTop: 4 },
  statsRow: { flexDirection: 'row', backgroundColor: '#fff', marginHorizontal: 16, borderRadius: 14, padding: 16, elevation: 4, marginTop: 16, justifyContent: 'space-around' },
  statItem: { alignItems: 'center' },
  statValue: { fontSize: 22, fontWeight: '900', color: '#1a1a2e' },
  statLabel: { fontSize: 13, color: '#888', marginTop: 2 },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: '#1a1a2e', marginHorizontal: 16, marginTop: 20, marginBottom: 10 },
  card: { marginHorizontal: 16, backgroundColor: '#fff', borderRadius: 14, paddingHorizontal: 16, elevation: 2 },
  orderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 12 },
  orderId: { fontSize: 14, fontWeight: '700', color: '#1a1a2e' },
  orderDate: { fontSize: 12, color: '#aaa', marginTop: 2 },
  orderRight: { alignItems: 'flex-end' },
  orderTotal: { fontSize: 15, fontWeight: '800', color: '#1a1a2e' },
  statusTag: { marginTop: 4, paddingHorizontal: 10, paddingVertical: 3, borderRadius: 10 },
  statusDelivered: { backgroundColor: '#e8f8ef' },
  statusTransit: { backgroundColor: '#fff8e1' },
  statusText: { fontSize: 11, fontWeight: '700' },
  divider: { height: 1, backgroundColor: '#f3f3f3' },
  menuRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14 },
  menuIcon: { width: 38, height: 38, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  menuLabel: { flex: 1, fontSize: 15, color: '#333', marginLeft: 14, fontWeight: '500' },
  logoutBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginHorizontal: 16, marginTop: 20, padding: 16, borderRadius: 14, backgroundColor: '#fff2f2', gap: 8 },
  logoutText: { color: '#FF6B6B', fontSize: 16, fontWeight: '700' },
});
