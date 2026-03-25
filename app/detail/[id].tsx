import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Dimensions,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { useProducts } from '../../src/context/ProductsContext';

const SCREEN_WIDTH = Dimensions.get('window').width;
const HERO_HEIGHT = SCREEN_WIDTH * 0.82;

function StarRating({ rate }: { rate: number }) {
  return (
    <View style={{ flexDirection: 'row', gap: 2 }}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Ionicons
          key={star}
          name={rate >= star ? 'star' : rate >= star - 0.5 ? 'star-half' : 'star-outline'}
          size={16}
          color="#F59E0B"
        />
      ))}
    </View>
  );
}

export default function DetailScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { products } = useProducts();

  const product = products.find((p: { id: number }) => p.id === Number(id));

  // Guard: product not found (should not happen in normal flow)
  if (!product) {
    return (
      <View style={styles.notFound}>
        <Ionicons name="alert-circle-outline" size={52} color="#D1D5DB" />
        <Text style={styles.notFoundText}>Product not found</Text>
        <TouchableOpacity onPress={() => router.back()} style={styles.backLink}>
          <Text style={styles.backLinkText}>Go back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 32 }}
      >
        {/* Hero image */}
        <View style={[styles.hero, { paddingTop: insets.top + 56 }]}>
          <Image
            source={{ uri: product.image }}
            style={styles.heroImage}
            resizeMode="contain"
          />
        </View>

        {/* Content card slides up over hero */}
        <View style={styles.sheet}>
          <View style={styles.categoryRow}>
            <Ionicons name="pricetag-outline" size={12} color="#4F46E5" />
            <Text style={styles.categoryText}>{product.category}</Text>
          </View>

          <Text style={styles.title}>{product.title}</Text>

          <View style={styles.priceRow}>
            <Text style={styles.price}>${product.price.toFixed(2)}</Text>
            <View style={styles.ratingBlock}>
              <StarRating rate={product.rating.rate} />
              <Text style={styles.ratingCount}>{product.rating.count} reviews</Text>
            </View>
          </View>

          {/* Stats strip */}
          <View style={styles.statsStrip}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{product.rating.rate.toFixed(1)}</Text>
              <Text style={styles.statLabel}>Rating</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{product.rating.count}</Text>
              <Text style={styles.statLabel}>Reviews</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>#{product.id}</Text>
              <Text style={styles.statLabel}>Product ID</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>{product.description}</Text>

          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>Details</Text>
          <View style={styles.table}>
            {[
              { key: 'Category', value: product.category },
              { key: 'Price', value: `$${product.price.toFixed(2)}` },
              { key: 'Rating', value: `${product.rating.rate} / 5` },
              { key: 'Reviews', value: String(product.rating.count) },
              { key: 'Product ID', value: String(product.id) },
            ].map((row, i) => (
              <View
                key={row.key}
                style={[styles.tableRow, i % 2 !== 0 && styles.tableRowAlt]}
              >
                <Text style={styles.tableKey}>{row.key}</Text>
                <Text style={styles.tableValue}>{row.value}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Floating back button */}
      <TouchableOpacity
        style={[styles.backBtn, { top: insets.top + 12 }]}
        onPress={() => router.back()}
        activeOpacity={0.85}
      >
        <Ionicons name="chevron-back" size={20} color="#111827" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F4FC' },
  notFound: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  notFoundText: { fontSize: 16, color: '#6B7280' },
  backLink: { paddingHorizontal: 24, paddingVertical: 10 },
  backLinkText: { fontSize: 15, color: '#4F46E5', fontWeight: '600' },
  hero: {
    width: SCREEN_WIDTH,
    height: HERO_HEIGHT,
    backgroundColor: '#F4F4FC',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  heroImage: { width: '100%', height: '100%' },
  sheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    marginTop: -28,
    padding: 24,
    minHeight: 500,
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    alignSelf: 'flex-start',
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    marginBottom: 12,
  },
  categoryText: {
    fontSize: 12,
    color: '#4F46E5',
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
    lineHeight: 30,
    marginBottom: 16,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  price: { fontSize: 30, fontWeight: '800', color: '#059669', letterSpacing: -0.5 },
  ratingBlock: { alignItems: 'flex-end', gap: 4 },
  ratingCount: { fontSize: 12, color: '#9CA3AF' },
  statsStrip: {
    flexDirection: 'row',
    backgroundColor: '#F9FAFB',
    borderRadius: 18,
    padding: 18,
    marginBottom: 4,
  },
  statItem: { flex: 1, alignItems: 'center', gap: 4 },
  statValue: { fontSize: 18, fontWeight: '700', color: '#111827' },
  statLabel: { fontSize: 12, color: '#9CA3AF' },
  statDivider: { width: 1, height: 32, backgroundColor: '#E5E7EB' },
  divider: { height: 1, backgroundColor: '#F3F4F6', marginVertical: 20 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#111827', marginBottom: 12 },
  description: { fontSize: 15, color: '#6B7280', lineHeight: 24 },
  table: { borderRadius: 16, overflow: 'hidden', borderWidth: 1, borderColor: '#F3F4F6' },
  tableRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 13,
    backgroundColor: '#FFFFFF',
  },
  tableRowAlt: { backgroundColor: '#F9FAFB' },
  tableKey: { fontSize: 14, color: '#6B7280', fontWeight: '500' },
  tableValue: {
    fontSize: 14,
    color: '#111827',
    fontWeight: '600',
    textTransform: 'capitalize',
    maxWidth: '60%',
    textAlign: 'right',
  },
  backBtn: {
    position: 'absolute',
    left: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.92)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
});
